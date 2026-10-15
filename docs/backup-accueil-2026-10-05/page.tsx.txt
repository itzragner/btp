import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ArrowRight, ShieldCheck, CalendarRange, MapPin, Clock } from 'lucide-react'
import JsonLd from '@/components/seo/JsonLd'
import { getOrganization } from '@/lib/seo/organization'
import SocialWall, { type SocialWallImage } from '@/components/marketing/SocialWall'
import PartnerMarquee from '@/components/marketing/PartnerMarquee'
import type { Realisation, Partner } from '@/payload-types'

export const revalidate = 60 // Revalidate cache every minute

/** Forme commune à une réalisation Payload et à une réalisation de démonstration (fallback). */
interface DisplayRealisation {
  id: string | number
  title: string
  slug: string
  pole: 'renovation' | 'vrd'
  summary: string
  location: string
  year: number
  client: string
  imageUrl?: string
  gallery?: Array<{ url?: string | null; alt?: string; sizes?: { card?: { url?: string | null } } }>
}

/** Forme commune à un partenaire Payload (logo relationnel) et à un partenaire de démonstration. */
interface DisplayPartner {
  name: string
  logoUrl?: string | null
}

export default async function HomePage() {
  const organization = await getOrganization()
  let realisations: Realisation[] = []
  let partners: Partner[] = []

  try {
    const payload = await getPayload({ config: configPromise })

    // Fetch latest 3 realisations
    const realisationsRes = await payload.find({
      collection: 'realisations',
      limit: 3,
      sort: '-createdAt',
    })
    realisations = realisationsRes.docs

    // Fetch partners
    const partnersRes = await payload.find({
      collection: 'partners',
      limit: 10,
    })
    partners = partnersRes.docs
  } catch (error) {
    console.warn('Failed to fetch from Payload CMS, using fallback data:', error)
  }

  // Fallback realisations if DB is empty
  const fallbackRealisations: DisplayRealisation[] = [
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
  ]

  const displayRealisations: DisplayRealisation[] = realisations.length > 0
    ? realisations.map((r) => ({
      id: r.id,
      title: r.title,
      slug: r.slug,
      pole: r.pole,
      summary: r.summary,
      location: r.location,
      year: r.year,
      client: r.client,
      gallery: r.gallery
        ?.filter((m): m is Exclude<typeof m, number> => typeof m === 'object')
        .map((m) => ({ url: m.url, alt: m.alt, sizes: { card: { url: m.sizes?.card?.url } } })),
    }))
    : fallbackRealisations

  // Images utilisées comme galerie temporaire tant que le widget de flux social n'est pas configuré
  const socialWallImages: SocialWallImage[] = displayRealisations
    .map((project) => {
      const url = project.gallery?.[0]?.sizes?.card?.url || project.gallery?.[0]?.url || project.imageUrl
      const alt = project.gallery?.[0]?.alt || project.title
      return url ? { url, alt } : null
    })
    .filter((img): img is SocialWallImage => img !== null)

  // Fallback partners if DB is empty. Les 5 premiers disposent d'un logo de démo ;
  // les suivants (références réelles du cahier des charges) s'affichent en texte
  // jusqu'à l'upload de leurs logos officiels dans Payload.
  // Fallback partners avec tous les logos officiels
  const fallbackPartners: DisplayPartner[] = [
    { name: 'Sanofi', logoUrl: '/images/partners/partner_2.png' },
    { name: 'Colas', logoUrl: '/images/partners/partner_1.png' },
    { name: 'Bouygues', logoUrl: '/images/partners/partner_3.png' },
    { name: 'Disneyland Paris', logoUrl: '/images/partners/partner_4.png' },
    { name: 'Citeos', logoUrl: '/images/partners/partner_5.png' },
    { name: 'Eiffage', logoUrl: '/images/partners/eiffage.png' },
    { name: 'Grand Paris Aménagement', logoUrl: '/images/partners/grand-paris-amenagement.png' },
    { name: 'Transdev', logoUrl: '/images/partners/transdev.png' },
    { name: 'Intermarché', logoUrl: '/images/partners/intermarche.png' },
  ]

  const displayPartners: DisplayPartner[] = partners.length > 0
    ? partners.map((p) => {
      const url = typeof p.logo === 'object' && p.logo ? p.logo.url : undefined
      const fallback = fallbackPartners.find((f) => f.name.toLowerCase() === p.name.toLowerCase())
      return {
        name: p.name,
        logoUrl: url || fallback?.logoUrl,
      }
    })
    : fallbackPartners

  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: organization.legalName,
    '@id': `${organization.url}/#organization`,
    url: organization.url,
    telephone: organization.telephone,
    email: organization.email,
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      streetAddress: organization.address.streetAddress,
      addressLocality: organization.address.addressLocality,
      postalCode: organization.address.postalCode,
      addressCountry: organization.address.addressCountry,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: organization.openingHours.dayOfWeek,
      opens: organization.openingHours.opens,
      closes: organization.openingHours.closes,
    },
  }

  return (
    <div className="flex flex-col w-full bg-white text-[#3C3C3B]">
      <JsonLd data={localBusinessJsonLd} />

      {/* 1. Hero Section - Bright & White-Dominant with White Opacity Overlay */}
      <section className="relative bg-white text-[#3C3C3B] py-24 sm:py-32 lg:py-40 overflow-hidden border-b border-slate-100">
        <Image
          src="/images/placeholders/hero_bg.png"
          alt="BTP Rénovation GIC"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center select-none pointer-events-none"
        />
        {/* White Opacity Calque Overlay (50%) */}
        <div className="absolute inset-0 bg-white/50 z-10" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-20 flex flex-col items-center text-center">
          <span className="text-xs sm:text-sm font-bold tracking-widest text-[#719363] uppercase bg-slate-100/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-slate-200/80 mb-6 inline-flex items-center gap-2 shadow-sm">
            Depuis 2019 en Île-de-France
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black max-w-5xl tracking-tight leading-tight text-[#3C3C3B]">
            Expert du bâtiment <span className="sm:whitespace-nowrap">& de l&apos;aménagement extérieur</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-700 max-w-2xl font-normal leading-relaxed">
            Gestion Immobilière Consulting (GIC) réalise vos chantiers de rénovation d&apos;intérieurs et travaux de VRD pour particuliers, professionnels et collectivités.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center w-full sm:w-auto">
            <Link
              href="/devis"
              className="inline-flex items-center justify-center font-bold bg-[#345030] text-white hover:bg-[#719363] transition-all rounded-xl px-8 py-4 text-base shadow-lg shadow-[#345030]/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              Estimer mon projet
            </Link>
            <Link
              href="/realisations"
              className="inline-flex items-center justify-center font-semibold bg-white border-2 border-slate-300 hover:border-[#719363] text-[#3C3C3B] hover:text-[#345030] transition-all rounded-xl px-8 py-4 text-base shadow-sm hover:shadow-md"
            >
              Voir nos chantiers
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Floating Trust & Certification Bar (Overlapping Hero bottom) */}
      <section className="relative z-30 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-14">
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-slate-50 shrink-0">
              <ShieldCheck className="h-7 w-7 text-[#719363]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#3C3C3B]">Garantie Décennale</h3>
              <p className="text-xs text-slate-500 mt-1">Travaux de structure et second œuvre assurés.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-slate-50 shrink-0">
              <CalendarRange className="h-7 w-7 text-[#719363]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#3C3C3B]">Depuis 2019</h3>
              <p className="text-xs text-slate-500 mt-1">+5 ans d&apos;expertise terrain en Île-de-France.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-slate-50 shrink-0">
              <MapPin className="h-7 w-7 text-[#719363]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#3C3C3B]">Proximité Locale</h3>
              <p className="text-xs text-slate-500 mt-1">Équipes réactives basées en région parisienne.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-slate-50 shrink-0">
              <Clock className="h-7 w-7 text-[#719363]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#3C3C3B]">Respect des Délais</h3>
              <p className="text-xs text-slate-500 mt-1">Planification rigoureuse et suivi d&apos;avancement.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Grid (White-Dominant minimalist cards on light background) */}
      <section className="py-20 sm:py-28 bg-slate-50/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#719363]">
              NOS DOMAINES D&apos;EXPERTISE
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#3C3C3B] mt-2">
              Nos deux grands pôles d&apos;activité
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
              Des artisans et techniciens qualifiés pour répondre à tous vos besoins en second œuvre et aménagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Pole 1: Rénovation */}
            <div className="group bg-white rounded-3xl p-8 sm:p-12 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#719363] bg-slate-100 px-3 py-1 rounded-full inline-block mb-4">
                  Intérieurs
                </span>
                <h3 className="text-2xl font-black text-[#3C3C3B] mb-4 group-hover:text-[#345030] transition-colors">
                  Rénovation Intérieure
                </h3>
                <p className="text-slate-600 mb-8 leading-relaxed text-sm sm:text-base">
                  Remise à neuf complète de vos pièces de vie ou de travail. Plâtrerie, électricité, isolation moderne et revêtements esthétiques pour un intérieur chaleureux et performant.
                </p>
                <ul className="space-y-3 mb-10 text-sm text-slate-700">
                  <li className="flex items-center">
                    <span className="text-[#719363] mr-2.5 font-bold">✓</span> Second œuvre & cloisons acoustiques
                  </li>
                  <li className="flex items-center">
                    <span className="text-[#719363] mr-2.5 font-bold">✓</span> Isolation thermique par l&apos;intérieur
                  </li>
                  <li className="flex items-center">
                    <span className="text-[#719363] mr-2.5 font-bold">✓</span> Peintures de qualité & revêtements de sols
                  </li>
                </ul>
              </div>
              <Link
                href="/renovation-interieure"
                className="w-full py-4 px-6 rounded-xl bg-[#345030] text-white hover:bg-[#719363] font-bold transition-all text-center flex items-center justify-between shadow-md"
              >
                <span>Découvrir le pôle Rénovation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Pole 2: VRD */}
            <div className="group bg-white rounded-3xl p-8 sm:p-12 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#719363] bg-slate-100 px-3 py-1 rounded-full inline-block mb-4">
                  Extérieurs
                </span>
                <h3 className="text-2xl font-black text-[#3C3C3B] mb-4 group-hover:text-[#345030] transition-colors">
                  VRD & Aménagements Extérieurs
                </h3>
                <p className="text-slate-600 mb-8 leading-relaxed text-sm sm:text-base">
                  Travaux de terrassement de précision, pavage d&apos;allées durables, conception de terrasses modernes et maçonnerie paysagère pour valoriser vos extérieurs.
                </p>
                <ul className="space-y-3 mb-10 text-sm text-slate-700">
                  <li className="flex items-center">
                    <span className="text-[#719363] mr-2.5 font-bold">✓</span> Terrassement & préparation de plateformes
                  </li>
                  <li className="flex items-center">
                    <span className="text-[#719363] mr-2.5 font-bold">✓</span> Pavage d&apos;allées, béton désactivé
                  </li>
                  <li className="flex items-center">
                    <span className="text-[#719363] mr-2.5 font-bold">✓</span> Conception de terrasses en bois et dalles
                  </li>
                </ul>
              </div>
              <Link
                href="/vrd-amenagements-exterieurs"
                className="w-full py-4 px-6 rounded-xl bg-[#345030] text-white hover:bg-[#719363] font-bold transition-all text-center flex items-center justify-between shadow-md"
              >
                <span>Découvrir le pôle VRD</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Partenaires Band */}
      <PartnerMarquee partners={displayPartners} />

      {/* 5. Réalisations Récentes (Pure White Background, Minimalist image-first cards) */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#719363]">
                NOS PROJETS
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#3C3C3B] mt-1">
                Nos Réalisations Récentes
              </h2>
            </div>
            <Link
              href="/realisations"
              className="mt-4 md:mt-0 font-bold bg-[#345030] text-white hover:bg-[#719363] rounded-xl px-6 py-3 text-sm shadow-sm transition-all inline-flex items-center gap-2"
            >
              <span>Découvrir tous nos projets</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayRealisations.map((project) => {
              const url = `/realisations/${project.slug}`
              const imageSrc = project.gallery?.[0]?.sizes?.card?.url || project.gallery?.[0]?.url || project.imageUrl
              const imgAlt = project.gallery?.[0]?.alt || project.title

              return (
                <div
                  key={project.id}
                  className="group relative flex flex-col bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    {imageSrc ? (
                      <Image
                        src={imageSrc}
                        alt={imgAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-sm">
                        [Photo Réalisation GIC]
                      </div>
                    )}
                    {/* Hover Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3C3C3B]/90 via-[#3C3C3B]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-end p-6 text-white">
                      <span className="text-xs font-semibold text-[#719363] uppercase tracking-wider mb-1">
                        {project.pole === 'renovation' ? 'Rénovation' : 'VRD & Extérieurs'}
                      </span>
                      <h4 className="text-base font-bold leading-snug">{project.title}</h4>
                      <p className="text-xs text-slate-200 mt-2 line-clamp-2">{project.summary}</p>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <span className="text-xs font-bold text-[#719363] uppercase tracking-wider">
                        {project.pole === 'renovation' ? 'Rénovation' : 'VRD & Extérieurs'}
                      </span>
                      <h3 className="text-lg font-bold text-[#3C3C3B] mt-1 mb-2 line-clamp-1 group-hover:text-[#345030] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <div className="border-t border-slate-100 pt-4 mt-4 flex items-center justify-between text-xs text-slate-500">
                      <span className="flex items-center gap-1 font-medium">
                        <MapPin className="h-3.5 w-3.5 text-[#719363]" /> {project.location}
                      </span>
                      <span className="font-semibold text-[#3C3C3B]">{project.year}</span>
                    </div>
                  </div>
                  <Link href={url} className="absolute inset-0 opacity-0 z-20" />
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. Social Wall */}
      <SocialWall fallbackImages={socialWallImages} />

      {/* 7. Footer CTA (Clean, Bright & White-Dominant Conversion Section) */}
      <section className="bg-slate-50 py-20 sm:py-28 border-t border-slate-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#719363] mb-3 block">
            DEMANDE DE DEVIS GRATUIT
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#3C3C3B] tracking-tight">
            Prêt à démarrer vos travaux ?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-xl mx-auto font-normal">
            Obtenez gratuitement une estimation détaillée de votre projet de rénovation ou d&apos;aménagement extérieur sous 48h.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/devis"
              className="inline-flex items-center justify-center font-bold bg-[#345030] text-white hover:bg-[#719363] transition-all duration-300 text-center shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] px-9 py-4 text-base rounded-xl"
            >
              Faire une demande de devis
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

