'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { checkoutFormSchema, type CheckoutFormData } from '@/lib/validation/order'
import { createOrderAction } from '@/app/actions/orders'
import { useCart } from '@/lib/cart/CartContext'
import { formatPrice } from '@/lib/shop/money'
import { calculateShippingCost } from '@/lib/shop/shipping'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { toast } from 'sonner'

export default function CommandePage() {
  const router = useRouter()
  const { items, subtotal, totalWeight, clear, isHydrated } = useCart()
  // Évite la redirection vers /panier entre le vidage du panier et l'arrivée sur la confirmation.
  const orderPlaced = useRef(false)
  const [isPending, setIsPending] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutFormSchema) as any,
    defaultValues: {
      billingSameAsShipping: true,
      gdprConsent: false,
      faxNumber: '',
      shippingAddress: { country: 'FR' },
      billingAddress: { country: 'FR' },
    },
  })

  const billingSameAsShipping = watch('billingSameAsShipping')
  const gdprConsent = watch('gdprConsent')

  // Redirige vers le panier si celui-ci est vide — seulement une fois le panier relu depuis
  // localStorage, sinon un rechargement de /commande renvoyait toujours vers /panier.
  useEffect(() => {
    if (isHydrated && items.length === 0 && !orderPlaced.current) {
      router.replace('/panier')
    }
  }, [isHydrated, items.length, router])

  const shippingCost = calculateShippingCost(totalWeight, subtotal)
  const total = subtotal + shippingCost

  const onSubmit = async (data: CheckoutFormData) => {
    setIsPending(true)
    try {
      const response = await createOrderAction({
        items: items.map((line) => ({
          productId: line.productId,
          variantLabel: line.variantLabel,
          quantity: line.quantity,
        })),
        customer: data,
      })

      if (response.success && response.orderNumber) {
        orderPlaced.current = true
        clear()
        router.push(`/commande/confirmation/${response.orderNumber}`)
      } else if (response.success) {
        // Honeypot déclenché : on affiche un succès factice sans créer de commande.
        clear()
        toast.success('Commande envoyée.')
      } else {
        toast.error(response.error || 'Une erreur est survenue.')
      }
    } catch {
      toast.error('Erreur réseau. Veuillez réessayer.')
    } finally {
      setIsPending(false)
    }
  }

  if (!isHydrated || items.length === 0) return null

  return (
    <div className="pt-28 md:pt-36 pb-16 md:pb-24 bg-background min-h-[calc(100vh-16rem)]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Panier', href: '/panier' }, { label: 'Commande' }]} />
        <h1 className="text-4xl sm:text-5xl font-black text-secondary mb-12">Finaliser ma commande</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <Card className="lg:col-span-2 border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl font-black text-secondary">Vos coordonnées</CardTitle>
              <CardDescription>
                Les champs marqués d&apos;une étoile (*) sont obligatoires.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Honeypot */}
                <div className="absolute top-0 left-0 w-0 h-0 overflow-hidden opacity-0 -z-50 pointer-events-none">
                  <label htmlFor="faxNumber">N&apos;écrivez rien ici</label>
                  <input id="faxNumber" type="text" tabIndex={-1} {...register('faxNumber')} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom et prénom *</Label>
                    <Input id="name" placeholder="Ex: Jean Dupont" {...register('name')} />
                    {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone *</Label>
                    <Input id="phone" type="tel" placeholder="Ex: 06 12 34 56 78" {...register('phone')} />
                    {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Adresse email *</Label>
                  <Input id="email" type="email" placeholder="jean.dupont@exemple.com" {...register('email')} />
                  {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
                </div>

                <div className="border-t border-border pt-6 space-y-4">
                  <h3 className="font-bold text-secondary">Adresse de livraison</h3>
                  <div className="space-y-2">
                    <Label htmlFor="shippingAddress.street">Adresse *</Label>
                    <Input id="shippingAddress.street" placeholder="12 rue des Lilas" {...register('shippingAddress.street')} />
                    {errors.shippingAddress?.street && (
                      <p className="text-xs text-destructive mt-1">{errors.shippingAddress.street.message}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="shippingAddress.postalCode">Code postal *</Label>
                      <Input id="shippingAddress.postalCode" placeholder="92190" {...register('shippingAddress.postalCode')} />
                      {errors.shippingAddress?.postalCode && (
                        <p className="text-xs text-destructive mt-1">{errors.shippingAddress.postalCode.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="shippingAddress.city">Ville *</Label>
                      <Input id="shippingAddress.city" placeholder="Meudon" {...register('shippingAddress.city')} />
                      {errors.shippingAddress?.city && (
                        <p className="text-xs text-destructive mt-1">{errors.shippingAddress.city.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-3 pt-2">
                  <Checkbox
                    id="billingSameAsShipping"
                    checked={billingSameAsShipping}
                    onCheckedChange={(checked: boolean) => setValue('billingSameAsShipping', checked)}
                  />
                  <Label htmlFor="billingSameAsShipping" className="text-sm font-normal cursor-pointer">
                    Utiliser la même adresse pour la facturation
                  </Label>
                </div>

                {!billingSameAsShipping && (
                  <div className="border-t border-border pt-6 space-y-4">
                    <h3 className="font-bold text-secondary">Adresse de facturation</h3>
                    <div className="space-y-2">
                      <Label htmlFor="billingAddress.street">Adresse *</Label>
                      <Input id="billingAddress.street" placeholder="12 rue des Lilas" {...register('billingAddress.street')} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="billingAddress.postalCode">Code postal *</Label>
                        <Input id="billingAddress.postalCode" placeholder="92190" {...register('billingAddress.postalCode')} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="billingAddress.city">Ville *</Label>
                        <Input id="billingAddress.city" placeholder="Meudon" {...register('billingAddress.city')} />
                      </div>
                    </div>
                    {errors.billingAddress && (
                      <p className="text-xs text-destructive mt-1">{errors.billingAddress.message as string}</p>
                    )}
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes de commande (optionnel)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Instructions de livraison, précisions sur votre commande..."
                    {...register('notes')}
                  />
                </div>

                <div className="flex items-start space-x-3 pt-2">
                  <Checkbox
                    id="gdprConsent"
                    checked={gdprConsent}
                    onCheckedChange={(checked: boolean) => setValue('gdprConsent', checked, { shouldValidate: true })}
                  />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor="gdprConsent" className="text-xs text-muted-foreground font-normal leading-normal cursor-pointer">
                      En cochant cette case, j&apos;accepte que GIC traite mes coordonnées dans le but strict de
                      traiter ma commande. Mes données ne seront jamais transmises à des tiers.
                    </Label>
                    {errors.gdprConsent && <p className="text-xs text-destructive">{errors.gdprConsent.message}</p>}
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full font-semibold" disabled={isPending}>
                  {isPending ? 'Enregistrement en cours...' : `Valider ma commande — ${formatPrice(total)}`}
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                  Le paiement en ligne sera bientôt disponible. Votre commande sera enregistrée avec le statut
                  &laquo;&nbsp;en attente de paiement&nbsp;&raquo; et notre équipe vous recontactera pour la finaliser.
                </p>
              </form>
            </CardContent>
          </Card>

          <div className="bg-slate-50 border border-border rounded-xl p-6 h-fit sticky top-24">
            <h2 className="text-lg font-bold text-secondary mb-4">Votre commande</h2>
            <ul className="space-y-3 mb-4">
              {items.map((line) => (
                <li key={`${line.productId}-${line.variantLabel || ''}`} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {line.name}
                    {line.variantLabel ? ` (${line.variantLabel})` : ''} × {line.quantity}
                  </span>
                  <span className="font-semibold text-secondary">{formatPrice(line.unitPrice * line.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-border pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Sous-total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Livraison</span>
                <span>{shippingCost === 0 ? 'Offerte' : formatPrice(shippingCost)}</span>
              </div>
            </div>
            <div className="border-t border-border mt-4 pt-4 flex justify-between font-bold text-secondary text-base">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Link href="/panier" className="block text-center text-xs text-muted-foreground hover:text-primary mt-4">
              ← Modifier mon panier
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
