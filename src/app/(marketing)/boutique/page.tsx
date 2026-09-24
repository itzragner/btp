import { getPayload } from 'payload'
import configPromise from '@payload-config'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import ShopCatalogClient, { type CatalogProduct } from '@/components/shop/ShopCatalogClient'
import { fallbackProducts } from '@/lib/shop/fallback-products'
import type { Metadata } from 'next'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Boutique - Matériaux, Entretien, Décoration & Outillage | GIC',
  description:
    'Découvrez la boutique GIC : matériaux, produits d\'entretien, décoration et outillage liés à nos prestations de rénovation et d\'aménagements extérieurs.',
}

export default async function BoutiquePage() {
  let products: CatalogProduct[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'products',
      where: { status: { equals: 'published' } },
      limit: 100,
      sort: '-createdAt',
    })
    products = res.docs as unknown as CatalogProduct[]
  } catch (error) {
    console.warn('Failed to fetch products, using fallback:', error)
  }

  const displayProducts = products.length > 0 ? products : (fallbackProducts as unknown as CatalogProduct[])

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Boutique' }]} />
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">Boutique GIC</span>
          <h1 className="text-4xl sm:text-5xl font-black text-secondary mt-2 mb-6">
            Matériaux & Accessoires
          </h1>
          <p className="text-lg text-muted-foreground">
            Retrouvez une sélection de matériaux, produits d&apos;entretien, décoration et outillage liés à nos
            prestations de rénovation et d&apos;aménagements extérieurs.
          </p>
        </div>

        <ShopCatalogClient products={displayProducts} />
      </div>
    </div>
  )
}
