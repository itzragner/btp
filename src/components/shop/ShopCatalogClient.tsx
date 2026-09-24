'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { formatPrice } from '@/lib/shop/money'
import { categoryLabels, type FallbackProduct } from '@/lib/shop/fallback-products'

interface ProductImage {
  url: string
  alt: string
  sizes?: { card?: { url: string } }
}

export interface CatalogProduct {
  id: string
  slug: string
  name: string
  shortDescription: string
  price: number
  compareAtPrice?: number | null
  category: FallbackProduct['category']
  images: ProductImage[]
}

const filters: Array<{ label: string; value: 'all' | FallbackProduct['category'] }> = [
  { label: 'Tous les produits', value: 'all' },
  { label: categoryLabels.materiaux, value: 'materiaux' },
  { label: categoryLabels.entretien, value: 'entretien' },
  { label: categoryLabels.decoration, value: 'decoration' },
  { label: categoryLabels.outillage, value: 'outillage' },
]

export default function ShopCatalogClient({ products }: { products: CatalogProduct[] }) {
  const [filter, setFilter] = useState<'all' | FallbackProduct['category']>('all')

  const filteredProducts = products.filter((p) => filter === 'all' || p.category === filter)

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all border ${
              filter === f.value
                ? 'bg-primary text-white border-primary shadow-sm'
                : 'bg-card text-muted-foreground border-border hover:bg-muted hover:text-foreground'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-border rounded-xl">
          <p className="text-muted-foreground">Aucun produit trouvé pour cette catégorie.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const mainImage = product.images?.[0]?.sizes?.card?.url || product.images?.[0]?.url
            const imgAlt = product.images?.[0]?.alt || product.name

            return (
              <div
                key={product.id}
                className="group relative flex flex-col bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="relative aspect-square bg-muted overflow-hidden">
                  {!mainImage ? (
                    <div className="absolute inset-0 bg-slate-800 flex items-center justify-center text-slate-500 font-bold text-sm text-center px-4">
                      [Photo Produit GIC]
                    </div>
                  ) : (
                    <Image
                      src={mainImage}
                      alt={imgAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="flex-grow p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-primary uppercase">
                      {categoryLabels[product.category]}
                    </span>
                    <h3 className="text-lg font-bold text-secondary mt-2 mb-2 line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {product.shortDescription}
                    </p>
                  </div>
                  <div className="border-t border-border pt-4 flex items-center gap-2">
                    <span className="text-lg font-bold text-secondary">{formatPrice(product.price)}</span>
                    {product.compareAtPrice && product.compareAtPrice > product.price && (
                      <span className="text-sm text-muted-foreground line-through">
                        {formatPrice(product.compareAtPrice)}
                      </span>
                    )}
                  </div>
                </div>
                <Link href={`/boutique/${product.slug}`} className="absolute inset-0 z-10">
                  <span className="sr-only">Voir {product.name}</span>
                </Link>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
