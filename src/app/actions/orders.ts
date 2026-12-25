'use server'

import { headers } from 'next/headers'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { checkoutRequestSchema, type CheckoutRequestData } from '@/lib/validation/order'
import { isRateLimited } from '@/lib/rate-limit'
import { sendEmail } from '@/lib/email/resend'
import { getOrderNotificationEmailTemplate, getOrderConfirmationEmailTemplate } from '@/lib/email/templates'
import { calculateShippingCost } from '@/lib/shop/shipping'
import { fallbackProducts } from '@/lib/shop/fallback-products'
import { getOrganization, formatPhoneDisplay } from '@/lib/seo/organization'
import { notificationRecipient } from '@/lib/email/recipient'

interface ResolvedItem {
  product: number
  productName: string
  variantLabel?: string
  quantity: number
  unitPrice: number
  weight: number
}

export async function createOrderAction(input: CheckoutRequestData) {
  // 1. Honeypot check (anti-bot)
  if (input.customer.faxNumber && input.customer.faxNumber.trim() !== '') {
    console.log('Honeypot triggered, discarding submission silently.')
    return { success: true, orderNumber: undefined }
  }

  // 2. Rate limiting (max 5 commandes par IP par heure)
  const headersList = await headers()
  const rawIp = headersList.get('x-forwarded-for') || '127.0.0.1'
  const ip = rawIp.split(',')[0].trim()

  if (isRateLimited(ip, { limit: 5, windowMs: 3600000 })) {
    return {
      success: false,
      error: 'Trop de commandes envoyées. Veuillez réessayer dans une heure ou nous contacter directement.',
    }
  }

  // 3. Server-side validation
  const validation = checkoutRequestSchema.safeParse(input)
  if (!validation.success) {
    return {
      success: false,
      error: 'Les données transmises sont incorrectes. Veuillez réviser le formulaire.',
    }
  }
  const data = validation.data

  const { shopEnabled, telephone } = await getOrganization()
  if (!shopEnabled) {
    return { success: false, error: 'La boutique est momentanément indisponible.' }
  }

  try {
    const payload = await getPayload({ config: configPromise })

    // 4. Recalcule chaque ligne côté serveur (jamais confiance dans les prix venant du client)
    const resolvedItems: ResolvedItem[] = []
    for (const item of data.items) {
      const numericId = Number(item.productId)
      let product: any = null
      if (!Number.isNaN(numericId)) {
        try {
          product = await payload.findByID({ collection: 'products', id: numericId, depth: 0 })
        } catch {
          // ID inconnu de Payload
        }
      }

      if (!product) {
        const isDemoProduct = fallbackProducts.some((p) => p.id === item.productId)
        return {
          success: false,
          error: isDemoProduct
            ? `Ce produit est un exemple de démonstration et n'est pas encore en vente. Merci de nous contacter directement au ${formatPhoneDisplay(telephone)}.`
            : "Un produit de votre panier n'est plus disponible.",
        }
      }

      const variant = item.variantLabel
        ? product.variants?.find((v: any) => v.label === item.variantLabel)
        : null
      if (item.variantLabel && !variant) {
        return {
          success: false,
          error: `L'option sélectionnée pour "${product.name}" n'est plus disponible.`,
        }
      }

      const availableStock = variant ? variant.stock : product.stock
      if (item.quantity > availableStock) {
        return {
          success: false,
          error: `Stock insuffisant pour "${product.name}"${variant ? ` (${variant.label})` : ''}. Il reste ${availableStock} unité(s).`,
        }
      }

      resolvedItems.push({
        product: numericId,
        productName: product.name,
        variantLabel: item.variantLabel,
        quantity: item.quantity,
        unitPrice: product.price + (variant?.priceModifier || 0),
        weight: product.weight,
      })
    }

    const subtotal = resolvedItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
    const totalWeight = resolvedItems.reduce((sum, i) => sum + i.weight * i.quantity, 0)
    const shippingCost = calculateShippingCost(totalWeight, subtotal)
    const total = subtotal + shippingCost

    const orderNumber = `GIC-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`

    await payload.create({
      collection: 'orders',
      data: {
        orderNumber,
        status: 'pending_payment',
        customerName: data.customer.name,
        customerEmail: data.customer.email,
        customerPhone: data.customer.phone,
        shippingAddress: data.customer.shippingAddress,
        billingSameAsShipping: data.customer.billingSameAsShipping,
        billingAddress: data.customer.billingSameAsShipping
          ? undefined
          : (data.customer.billingAddress as any),
        items: resolvedItems.map((item) => ({
          product: item.product,
          productName: item.productName,
          variantLabel: item.variantLabel,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        })),
        subtotal,
        shippingCost,
        total,
        notes: data.customer.notes,
      },
      context: { skipMarkAsRead: true },
    })

    // 5. Décrémente le stock (best-effort, non transactionnel)
    for (const item of resolvedItems) {
      try {
        const product = await payload.findByID({ collection: 'products', id: item.product })
        if (item.variantLabel && product.variants) {
          const updatedVariants = product.variants.map((v: any) =>
            v.label === item.variantLabel ? { ...v, stock: Math.max(0, v.stock - item.quantity) } : v,
          )
          await payload.update({ collection: 'products', id: item.product, data: { variants: updatedVariants } })
        } else {
          await payload.update({
            collection: 'products',
            id: item.product,
            data: { stock: Math.max(0, product.stock - item.quantity) },
          })
        }
      } catch (err) {
        console.warn('Stock decrement failed for product', item.product, err)
      }
    }

    // 6. Emails transactionnels
    const notificationHtml = getOrderNotificationEmailTemplate({
      orderNumber,
      customerName: data.customer.name,
      customerEmail: data.customer.email,
      customerPhone: data.customer.phone,
      items: resolvedItems,
      subtotal,
      shippingCost,
      total,
      shippingAddress: data.customer.shippingAddress,
    })
    const company = await getOrganization()
    const adminEmail = notificationRecipient(company)
    await sendEmail({
      to: adminEmail,
      subject: `Nouvelle commande boutique ${orderNumber}`,
      html: notificationHtml,
    })

    const confirmationHtml = getOrderConfirmationEmailTemplate({ company, 
      orderNumber,
      customerName: data.customer.name,
      items: resolvedItems,
      subtotal,
      shippingCost,
      total,
    })
    await sendEmail({
      to: data.customer.email,
      subject: `Confirmation de votre commande ${company.brandName} ${orderNumber}`,
      html: confirmationHtml,
    })

    return { success: true, orderNumber }
  } catch (error) {
    console.warn('Error creating order:', error)
    return {
      success: false,
      error:
        "Une erreur technique est survenue lors de l'enregistrement de votre commande. Veuillez nous contacter par téléphone.",
    }
  }
}
