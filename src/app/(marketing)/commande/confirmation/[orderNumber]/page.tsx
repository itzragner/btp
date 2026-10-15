import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { formatPrice } from '@/lib/shop/money'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CheckCircle2 } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Commande confirmée | Boutique GIC',
  robots: { index: false, follow: false },
}

interface PageProps {
  params: Promise<{ orderNumber: string }>
}

export default async function OrderConfirmationPage({ params }: PageProps) {
  const { orderNumber } = await params

  let order: any = null
  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'orders',
      where: { orderNumber: { equals: orderNumber } },
      limit: 1,
    })
    order = res.docs[0] || null
  } catch (error) {
    console.warn('Failed to fetch order:', error)
  }

  if (!order) {
    notFound()
  }

  return (
    <div className="pt-28 md:pt-36 pb-16 md:pb-24 bg-background min-h-[calc(100vh-16rem)]">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-primary/10 p-4 rounded-full mb-6 inline-flex">
          <CheckCircle2 className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-secondary mb-3">Commande enregistrée !</h1>
        <p className="text-muted-foreground mb-8">
          Merci {order.customerName}, votre commande <strong className="text-secondary">{order.orderNumber}</strong>{' '}
          a bien été enregistrée. Un email de confirmation vient de vous être envoyé.
        </p>

        <div className="bg-slate-50 border border-border rounded-xl p-6 text-left mb-8">
          <ul className="space-y-3 mb-4">
            {order.items.map((item: any, idx: number) => (
              <li key={idx} className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {item.productName}
                  {item.variantLabel ? ` (${item.variantLabel})` : ''} × {item.quantity}
                </span>
                <span className="font-semibold text-secondary">{formatPrice(item.unitPrice * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-border pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Sous-total</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Livraison</span>
              <span>{order.shippingCost === 0 ? 'Offerte' : formatPrice(order.shippingCost)}</span>
            </div>
            <div className="flex justify-between font-bold text-secondary text-base pt-2 border-t border-border">
              <span>Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-sm text-slate-700 mb-8">
          <strong className="text-secondary block mb-1">Statut : en attente de paiement</strong>
          Le paiement en ligne sera bientôt disponible directement sur le site. En attendant, notre équipe vous
          recontactera au plus vite pour finaliser le règlement de votre commande.
        </div>

        <Link href="/boutique" className={cn(buttonVariants({ size: 'lg' }))}>
          Continuer mes achats
        </Link>
      </div>
    </div>
  )
}
