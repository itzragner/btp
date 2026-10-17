'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/lib/cart/CartContext'
import { formatPrice } from '@/lib/shop/money'
import { calculateShippingCost, FREE_SHIPPING_THRESHOLD_CENTS } from '@/lib/shop/shipping'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'

export default function PanierPage() {
  const { items, updateQuantity, removeItem, subtotal, totalWeight } = useCart()

  const shippingCost = items.length > 0 ? calculateShippingCost(totalWeight, subtotal) : 0
  const total = subtotal + shippingCost

  return (
    <div className="pt-28 md:pt-36 pb-16 md:pb-24 bg-background min-h-[calc(100vh-16rem)]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Panier' }]} />
        <h1 className="text-4xl sm:text-5xl font-black text-secondary mb-12">Mon Panier</h1>

        {items.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-border rounded-xl flex flex-col items-center">
            <ShoppingBag className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-6">Votre panier est actuellement vide.</p>
            <Link href="/boutique" className={cn(buttonVariants({ size: 'lg' }))}>
              Découvrir la boutique
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-4">
              {items.map((line) => (
                <div
                  key={`${line.productId}-${line.variantLabel || ''}`}
                  className="flex items-center gap-4 bg-card border border-border rounded-xl p-4"
                >
                  <div className="relative h-20 w-20 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                    {line.imageUrl ? (
                      <Image src={line.imageUrl} alt={line.name} fill sizes="80px" className="object-cover" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-slate-500 bg-slate-800 text-center px-1">
                        Photo
                      </div>
                    )}
                  </div>
                  <div className="flex-grow min-w-0">
                    <Link
                      href={`/boutique/${line.slug}`}
                      className="font-bold text-secondary hover:text-primary transition-colors line-clamp-1"
                    >
                      {line.name}
                    </Link>
                    {line.variantLabel && (
                      <p className="text-xs text-muted-foreground mt-0.5">Option : {line.variantLabel}</p>
                    )}
                    <p className="text-sm font-semibold text-secondary mt-1">{formatPrice(line.unitPrice)}</p>
                  </div>
                  <div className="flex items-center border border-border rounded-lg flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => updateQuantity(line.productId, line.variantLabel, line.quantity - 1)}
                      className="p-2 text-muted-foreground hover:text-primary transition-colors"
                      aria-label="Diminuer la quantité"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{line.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(line.productId, line.variantLabel, line.quantity + 1)}
                      className="p-2 text-muted-foreground hover:text-primary transition-colors"
                      aria-label="Augmenter la quantité"
                      disabled={line.quantity >= line.maxQuantity}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="text-right w-20 flex-shrink-0 font-bold text-secondary">
                    {formatPrice(line.unitPrice * line.quantity)}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(line.productId, line.variantLabel)}
                    className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                    aria-label={`Retirer ${line.name} du panier`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-slate-50 border border-border rounded-xl p-6 h-fit sticky top-24">
              <h2 className="text-lg font-bold text-secondary mb-4">Récapitulatif</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Sous-total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Livraison estimée</span>
                  <span>{shippingCost === 0 ? 'Offerte' : formatPrice(shippingCost)}</span>
                </div>
                {subtotal < FREE_SHIPPING_THRESHOLD_CENTS && (
                  <p className="text-xs text-primary">
                    Plus que {formatPrice(FREE_SHIPPING_THRESHOLD_CENTS - subtotal)} pour la livraison offerte !
                  </p>
                )}
              </div>
              <div className="border-t border-border mt-4 pt-4 flex justify-between font-bold text-secondary text-base">
                <span>Total estimé</span>
                <span>{formatPrice(total)}</span>
              </div>
              <Link href="/commande" className="block mt-6">
                <Button size="lg" className="w-full font-semibold">
                  Passer commande
                </Button>
              </Link>
              <p className="text-xs text-muted-foreground text-center mt-4">
                Livraison et taxes recalculées à l&apos;étape suivante.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
