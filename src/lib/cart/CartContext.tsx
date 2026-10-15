'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export interface CartItem {
  productId: string
  slug: string
  name: string
  imageUrl?: string
  variantLabel?: string
  unitPrice: number // centimes, pour affichage — recalculé côté serveur à la commande
  quantity: number
  maxQuantity: number // stock disponible pour ce produit/variante
  weight: number // kg, pour l'estimation des frais de livraison
}

interface CartContextValue {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void
  updateQuantity: (productId: string, variantLabel: string | undefined, quantity: number) => void
  removeItem: (productId: string, variantLabel?: string) => void
  clear: () => void
  itemCount: number
  subtotal: number
  totalWeight: number
  /** false tant que le panier n'a pas été relu depuis localStorage (premier rendu client). */
  isHydrated: boolean
}

const CartContext = createContext<CartContextValue | null>(null)

const STORAGE_KEY = 'gic-cart'

function sameLine(a: { productId: string; variantLabel?: string }, b: { productId: string; variantLabel?: string }) {
  return a.productId === b.productId && (a.variantLabel || '') === (b.variantLabel || '')
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  // Charge le panier depuis localStorage après le montage (évite les mismatches SSR/CSR)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setItems(JSON.parse(stored))
    } catch {
      // localStorage indisponible ou données corrompues : on repart d'un panier vide
    } finally {
      setIsHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!isHydrated) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items, isHydrated])

  const addItem: CartContextValue['addItem'] = (item, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((line) => sameLine(line, item))
      if (existing) {
        const nextQuantity = Math.min(existing.quantity + quantity, existing.maxQuantity)
        return prev.map((line) => (sameLine(line, item) ? { ...line, quantity: nextQuantity } : line))
      }
      return [...prev, { ...item, quantity: Math.min(quantity, item.maxQuantity) }]
    })
  }

  const updateQuantity: CartContextValue['updateQuantity'] = (productId, variantLabel, quantity) => {
    setItems((prev) =>
      prev
        .map((line) =>
          sameLine(line, { productId, variantLabel })
            ? { ...line, quantity: Math.max(1, Math.min(quantity, line.maxQuantity)) }
            : line,
        )
        .filter((line) => line.quantity > 0),
    )
  }

  const removeItem: CartContextValue['removeItem'] = (productId, variantLabel) => {
    setItems((prev) => prev.filter((line) => !sameLine(line, { productId, variantLabel })))
  }

  const clear = () => setItems([])

  const itemCount = items.reduce((sum, line) => sum + line.quantity, 0)
  const subtotal = items.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0)
  const totalWeight = items.reduce((sum, line) => sum + line.weight * line.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, addItem, updateQuantity, removeItem, clear, itemCount, subtotal, totalWeight, isHydrated }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart doit être utilisé à l\'intérieur d\'un <CartProvider>.')
  return ctx
}
