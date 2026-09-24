import { getPayload } from 'payload'
import configPromise from '@payload-config'
import RealisationsClient from '@/components/marketing/RealisationsClient'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import type { Metadata } from 'next'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Nos Réalisations et Chantiers Récents | GIC',
  description: 'Découvrez nos chantiers de rénovation intérieure et de VRD / aménagements extérieurs réalisés en Île-de-France depuis 2019.',
}

export default async function RealisationsPage() {
  let realisations: any[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'realisations',
      limit: 100,
      sort: '-createdAt',
    })
    realisations = res.docs
  } catch (error) {
    console.warn('Failed to fetch realisations, using fallback:', error)
  }

  const fallbackRealisations = [
    {
      id: 'fallback-1',
      title: 'Rénovation complète appartement Haussmannien',
      slug: 'renovation-appartement-haussmannien',
      pole: 'renovation',
      summary: 'Remise à neuf complète d\'un appartement de 90m² avec conservation des moulures et optimisation énergétique.',
      location: 'Paris 8e',
      year: 2024,
      client: 'Particulier',
      imageUrl: '/images/placeholders/renovation_haussmannien.png',
    },
    {
      id: 'fallback-2',
      title: 'Aménagement de cour extérieure & pavage',
      slug: 'amenagement-cour-exterieure-pavage',
      pole: 'vrd',
      summary: 'Création d\'une allée carrossable en béton désactivé et pose de pavés rustiques pour une entrée de villa.',
      location: 'Meudon (92)',
      year: 2023,
      client: 'Particulier',
      imageUrl: '/images/placeholders/vrd_pavage_cour.png',
    },
    {
      id: 'fallback-3',
      title: 'Rénovation de bureaux d\'entreprise',
      slug: 'renovation-bureaux-entreprise',
      pole: 'renovation',
      summary: 'Cloisonnement acoustique, peinture aux normes RSE et pose de sols souples pour un espace coworking.',
      location: 'Boulogne-Billancourt (92)',
      year: 2024,
      client: 'Professionnel',
      imageUrl: '/images/placeholders/renovation_bureaux.png',
    },
    {
      id: 'fallback-4',
      title: 'Terrassement de piscine & aménagement paysager',
      slug: 'terrassement-piscine-amenagement-paysager',
      pole: 'vrd',
      summary: 'Creusement du bassin, raccordement technique aux réseaux, et création d\'un entourage de terrasse en lames composite.',
      location: 'Versailles (78)',
      year: 2023,
      client: 'Particulier',
      imageUrl: '/images/placeholders/vrd_pavage_cour.png',
    },
  ]

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Réalisations' }]} />
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">Portfolio</span>
          <h1 className="text-4xl sm:text-5xl font-black text-secondary mt-2 mb-6">
            Nos Réalisations
          </h1>
          <p className="text-lg text-muted-foreground">
            Explorez nos réalisations récentes de second œuvre d'intérieur et d'aménagement de terrain extérieur. Nous apportons la même exigence de qualité à chaque chantier.
          </p>
        </div>

        <RealisationsClient
          initialRealisations={realisations as any}
          fallbackRealisations={fallbackRealisations as any}
        />
      </div>
    </div>
  )
}
