import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import ProductGallery from '@/components/shop/ProductGallery'
import AddToCartForm from '@/components/shop/AddToCartForm'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import JsonLd from '@/components/seo/JsonLd'
import { renderLexical } from '@/lib/render-lexical'
import { formatPrice } from '@/lib/shop/money'
import { categoryLabels, fallbackProducts, type FallbackProduct } from '@/lib/shop/fallback-products'
import { getOrganization } from '@/lib/seo/organization'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ArrowLeft, Package, Truck } from 'lucide-react'
import type { Metadata } from 'next'
import type { Product, Media, Realisation } from '@/payload-types'

export const revalidate = 60

interface PageProps {
  params: Promise<{ slug: string }>
}

/** Produit Payload avec ses relations peuplées (comportement par défaut de `payload.find`). */
type PopulatedProduct = Omit<Product, 'images' | 'relatedRealisation'> & {
  images: Media[]
  relatedRealisation?: Realisation | null
}

type DisplayProduct = PopulatedProduct | FallbackProduct

async function getProduct(slug: string): Promise<DisplayProduct | null> {
  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'products',
      where: { slug: { equals: slug }, status: { equals: 'published' } },
      limit: 1,
    })
    if (res.docs.length > 0) return res.docs[0] as unknown as PopulatedProduct
  } catch (error) {
    console.warn('Payload fetch error:', error)
  }

  return fallbackProducts.find((p) => p.slug === slug) || null
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProduct(slug)
  if (!product) {
    return { title: 'Produit non trouvé | GIC' }
  }
  return {
    title: `${product.name} | Boutique GIC`,
    description: product.shortDescription,
  }
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params
  const [product, organization] = await Promise.all([getProduct(slug), getOrganization()])

  if (!product) {
    notFound()
  }

  const variants = (product.variants || []).map((v) => ({
    label: v.label,
    priceModifier: v.priceModifier ?? 0,
    stock: v.stock,
  }))
  const galleryImages = ((product.images || []) as Media[]).filter(
    (img): img is Media & { url: string } => !!img.url,
  )
  const mainImageUrl = galleryImages[0]?.sizes?.card?.url || galleryImages[0]?.url || undefined
  const totalStock = variants.length > 0
    ? variants.reduce((sum, v) => sum + (v.stock || 0), 0)
    : product.stock

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    sku: product.sku,
    image: galleryImages.map((img) => `${organization.url}${img.url}`),
    offers: {
      '@type': 'Offer',
      url: `${organization.url}/boutique/${product.slug}`,
      priceCurrency: 'EUR',
      price: (product.price / 100).toFixed(2),
      availability: totalStock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: organization.legalName,
      },
    },
  }

  return (
    <article className="pt-28 md:pt-36 pb-16 md:pb-24 bg-background min-h-[calc(100vh-16rem)]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <JsonLd data={productJsonLd} />
        <Breadcrumbs items={[{ label: 'Boutique', href: '/boutique' }, { label: product.name }]} />

        <Link href="/boutique" className="inline-flex items-center text-sm font-semibold text-primary hover:underline mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour à la boutique
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <ProductGallery images={galleryImages} />
          </div>

          <div>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary border border-primary/20 uppercase">
              {categoryLabels[product.category]}
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-secondary mt-4 mb-3 tracking-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-bold text-secondary">{formatPrice(product.price)}</span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-base text-muted-foreground line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
            <p className="text-muted-foreground mb-8">{product.shortDescription}</p>

            <AddToCartForm
              productId={String(product.id)}
              slug={product.slug}
              name={product.name}
              basePrice={product.price}
              baseStock={product.stock}
              weight={product.weight}
              variants={variants}
              imageUrl={mainImageUrl}
            />

            <div className="mt-8 pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Référence : {product.sku}</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Expédition sous 3 à 5 jours ouvrés</span>
              </div>
            </div>
          </div>
        </div>

        {'description' in product && product.description && (
          <div className="prose prose-slate max-w-none mt-16 border-t border-border pt-8">
            <h2 className="text-2xl font-bold text-secondary mb-4">Description détaillée</h2>
            {renderLexical(product.description)}
          </div>
        )}

        {'relatedRealisation' in product && product.relatedRealisation && (
          <div className="mt-16 bg-slate-50 border border-border rounded-2xl p-8 text-center">
            <h3 className="text-lg font-bold text-secondary mb-3">Ce produit a été utilisé sur un chantier GIC</h3>
            <Link
              href={`/realisations/${product.relatedRealisation.slug}`}
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
            >
              Voir la réalisation associée
            </Link>
          </div>
        )}
      </div>
    </article>
  )
}
