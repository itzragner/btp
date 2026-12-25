import { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { getOrganization } from '@/lib/seo/organization'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'https://www.gic-consulting.fr'

  // Static routes
  const staticRoutes = [
    '',
    '/renovation-interieure',
    '/vrd-amenagements-exterieurs',
    '/realisations',
    '/a-propos',
    '/contact',
    '/devis',
    '/mentions-legales',
    '/politique-de-confidentialite',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }))

  const { shopEnabled } = await getOrganization()
  if (shopEnabled) {
    staticRoutes.push({ url: `${baseUrl}/boutique`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 })
  }

  let projectRoutes: any[] = []
  let productRoutes: any[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const projects = await payload.find({
      collection: 'realisations',
      limit: 100,
      select: {
        slug: true,
        updatedAt: true,
      },
    })

    projectRoutes = projects.docs.map((project) => ({
      url: `${baseUrl}/realisations/${project.slug}`,
      lastModified: new Date(project.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))

    if (shopEnabled) {
      const products = await payload.find({
        collection: 'products',
        where: { status: { equals: 'published' } },
        limit: 100,
        select: {
          slug: true,
          updatedAt: true,
        },
      })

      productRoutes = (products.docs as any[]).map((product) => ({
        url: `${baseUrl}/boutique/${product.slug}`,
        lastModified: new Date(product.updatedAt),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      }))
    }
  } catch (error) {
    console.warn('Failed to generate dynamic sitemap routes:', error)
  }

  return [...staticRoutes, ...projectRoutes, ...productRoutes]
}
