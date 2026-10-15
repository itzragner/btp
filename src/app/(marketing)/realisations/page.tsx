import { getPayload } from 'payload'
import configPromise from '@payload-config'
import RealisationsClient from '@/components/marketing/RealisationsClient'
import PageHero from '@/components/marketing/PageHero'
import CtaBand from '@/components/marketing/CtaBand'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { VISUALS } from '@/lib/visuals'
import { getOrganization } from '@/lib/seo/organization'
import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Nos Réalisations & Chantiers BTP | GIC Constructions',
  description: 'Découvrez nos projets de rénovation intérieure et nos chantiers de VRD et d’aménagement extérieur réalisés en Île-de-France depuis 2019.',
}

export default async function RealisationsPage() {
  const organization = await getOrganization()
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
      title: 'Rénovation complète appartement Haussmannien & moulures',
      slug: 'renovation-appartement-haussmannien',
      pole: 'renovation',
      summary: 'Remise à neuf complète d\'un appartement de 90m² avec conservation des moulures et isolation thermique.',
      location: 'Paris 8e',
      year: 2024,
      client: 'Particulier',
      imageUrl: VISUALS.renovation.intro.src,
    },
    {
      id: 'fallback-2',
      title: 'Aménagement de cour extérieure & pavage granit',
      slug: 'amenagement-cour-exterieure-pavage',
      pole: 'vrd',
      summary: 'Création d\'une allée carrossable en béton désactivé et pose de pavés rustiques pour une entrée de villa.',
      location: 'Meudon (92)',
      year: 2023,
      client: 'Particulier',
      imageUrl: VISUALS.vrd.intro.src,
    },
    {
      id: 'fallback-3',
      title: 'Rénovation complète de bureaux d\'entreprise',
      slug: 'renovation-bureaux-entreprise',
      pole: 'renovation',
      summary: 'Cloisonnement acoustique, peinture aux normes RSE et pose de sols souples pour un espace coworking.',
      location: 'Boulogne-Billancourt (92)',
      year: 2024,
      client: 'Professionnel',
      imageUrl: VISUALS.renovation.hero.src,
    },
    {
      id: 'fallback-4',
      title: 'Terrassement & aménagement de parvis minéral',
      slug: 'terrassement-piscine-amenagement-paysager',
      pole: 'vrd',
      summary: 'Décaissement, raccordement technique aux réseaux pluviaux et pose de dalles grand format.',
      location: 'Nanterre (92)',
      year: 2023,
      client: 'Collectivité',
      imageUrl: VISUALS.hero[2].src,
    },
  ]

  return (
    <div className="flex flex-col w-full bg-white text-[#3C3C3B]">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="Portfolio & Projets BTP"
        title="Nos Réalisations"
        highlight="L’Excellence sur le Terrain"
        description="Découvrez nos projets majeurs menés en rénovation intérieure, voirie et aménagement extérieur dans toute l’Île-de-France."
        image={VISUALS.realisations.hero.src}
        imageAlt={VISUALS.realisations.hero.alt}
        breadcrumbs={<Breadcrumbs items={[{ label: 'Réalisations' }]} />}
        actions={
          <a
            href="#galerie"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#719363] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#345030]"
          >
            Explorer les chantiers récents
            <ArrowRight className="h-4 w-4" />
          </a>
        }
      />

      {/* 2. Portfolio Grid Filter */}
      <section id="galerie" className="scroll-mt-24 py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RealisationsClient
            initialRealisations={realisations as any}
            fallbackRealisations={fallbackRealisations as any}
          />
        </div>
      </section>

      {/* 3. CTA Band */}
      <CtaBand telephone={organization.telephone} />
    </div>
  )
}
