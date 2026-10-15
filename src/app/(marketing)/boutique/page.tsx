import { getPayload } from 'payload'
import configPromise from '@payload-config'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import PageHero from '@/components/marketing/PageHero'
import CtaBand from '@/components/marketing/CtaBand'
import ShopCatalogClient, { type CatalogProduct } from '@/components/shop/ShopCatalogClient'
import { fallbackProducts } from '@/lib/shop/fallback-products'
import { VISUALS } from '@/lib/visuals'
import { getOrganization } from '@/lib/seo/organization'
import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Boutique — Matériaux, Entretien, Décoration & Outillage | GIC',
  description:
    'Découvrez la boutique GIC : matériaux, produits d\'entretien, décoration et outillage recommandés pour vos chantiers de rénovation et aménagements extérieurs.',
}

export default async function BoutiquePage() {
  const organization = await getOrganization()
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
    <div className="flex flex-col w-full bg-white text-[#3C3C3B]">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="Matériaux & Équipements Pro"
        title="La Boutique BTP"
        highlight="Matériaux & Équipements Professionnels"
        description="Spécialiste du matériel BTP, GIC propose une sélection rigoureuse de produits d’entretien, revêtements et outillage professionnel."
        image={VISUALS.boutique.hero.src}
        imageAlt={VISUALS.boutique.hero.alt}
        breadcrumbs={<Breadcrumbs items={[{ label: 'Boutique' }]} />}
        actions={
          <a
            href="#catalogue"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#719363] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#345030]"
          >
            Découvrir les produits de chantier
            <ArrowRight className="h-4 w-4" />
          </a>
        }
      />

      {/* 2. Shop Catalog Section */}
      <section id="catalogue" className="scroll-mt-24 py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ShopCatalogClient products={displayProducts} />
        </div>
      </section>

      {/* 3. CTA Band */}
      <CtaBand telephone={organization.telephone} />
    </div>
  )
}
