import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'https://www.gic-consulting.fr'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/', '/panier', '/commande'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
