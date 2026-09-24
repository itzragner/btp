'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/lib/cart/CartContext'
import { formatPrice } from '@/lib/shop/money'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Minus, Plus, ShoppingCart, Check } from 'lucide-react'
import { toast } from 'sonner'

interface Variant {
  label: string
  priceModifier: number
  stock: number
}

interface AddToCartFormProps {
  productId: string
  slug: string
  name: string
  basePrice: number
  baseStock: number
  weight: number
  variants: Variant[]
  imageUrl?: string
}

export default function AddToCartForm({
  productId,
  slug,
  name,
  basePrice,
  baseStock,
  weight,
  variants,
  imageUrl,
}: AddToCartFormProps) {
  const { addItem } = useCart()
  const [selectedVariant, setSelectedVariant] = useState<string>(variants[0]?.label || '')
  const [quantity, setQuantity] = useState(1)
  const [justAdded, setJustAdded] = useState(false)

  const activeVariant = variants.find((v) => v.label === selectedVariant)
  const unitPrice = basePrice + (activeVariant?.priceModifier || 0)
  const availableStock = variants.length > 0 ? activeVariant?.stock ?? 0 : baseStock

  const canAddToCart = useMemo(
    () => availableStock > 0 && (variants.length === 0 || !!selectedVariant),
    [availableStock, variants.length, selectedVariant],
  )

  const handleAdd = () => {
    if (!canAddToCart) return
    addItem(
      {
        productId,
        slug,
        name,
        imageUrl,
        variantLabel: variants.length > 0 ? selectedVariant : undefined,
        unitPrice,
        maxQuantity: availableStock,
        weight,
      },
      quantity,
    )
    setJustAdded(true)
    toast.success(`${name} ajouté au panier.`)
    setTimeout(() => setJustAdded(false), 2000)
  }

  return (
    <div className="space-y-6">
      {variants.length > 0 && (
        <div className="space-y-2">
          <Label>Choisir une option *</Label>
          <Select value={selectedVariant} onValueChange={(val) => val && setSelectedVariant(val)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Sélectionner une option" />
            </SelectTrigger>
            <SelectContent>
              {variants.map((v) => (
                <SelectItem key={v.label} value={v.label} disabled={v.stock <= 0}>
                  {v.label} {v.stock <= 0 ? '(rupture de stock)' : ''}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="flex items-center gap-4">
        <Label>Quantité</Label>
        <div className="flex items-center border border-border rounded-lg">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="p-2 text-muted-foreground hover:text-primary transition-colors"
            aria-label="Diminuer la quantité"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(availableStock || 1, q + 1))}
            className="p-2 text-muted-foreground hover:text-primary transition-colors"
            aria-label="Augmenter la quantité"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <span className="text-xs text-muted-foreground">
          {availableStock > 0 ? `${availableStock} en stock` : 'Rupture de stock'}
        </span>
      </div>

      <div className="flex items-center gap-4">
        <Button size="lg" className="flex-1 font-semibold" disabled={!canAddToCart} onClick={handleAdd}>
          {justAdded ? (
            <>
              <Check className="mr-2 h-4 w-4" /> Ajouté !
            </>
          ) : (
            <>
              <ShoppingCart className="mr-2 h-4 w-4" /> Ajouter au panier — {formatPrice(unitPrice)}
            </>
          )}
        </Button>
      </div>

      {justAdded && (
        <Link href="/panier" className="block text-center text-sm font-semibold text-primary hover:underline">
          Voir mon panier →
        </Link>
      )}
    </div>
  )
}
