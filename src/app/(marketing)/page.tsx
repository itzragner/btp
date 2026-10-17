import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowRight, MapPin } from 'lucide-react'
import JsonLd from '@/components/seo/JsonLd'
import { getOrganization } from '@/lib/seo/organization'
import SocialWall, { type SocialWallImage } from '@/components/marketing/SocialWall'
import PartnerMarquee from '@/components/marketing/PartnerMarquee'
import HeroShowcase from '@/components/marketing/HeroShowcase'
import Reveal from '@/components/marketing/Reveal'
import StatCounters from '@/components/marketing/StatCounters'
import ProcessSteps from '@/components/marketing/ProcessSteps'
import CtaBand from '@/components/marketing/CtaBand'
import SectionHeading from '@/components/marketing/SectionHeading'
import type { Realisation, Partner } from '@/payload-types'
import { VISUALS } from '@/lib/visuals'
import { formatOratoricalText } from '@/lib/typography'

export const revalidate = 60 // Revalidate cache every minute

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

    const realisationsRes = await payload.find({
      collection: 'realisations',
      limit: 3,
      sort: '-createdAt',
    })
    realisations = realisationsRes.docs

    const partnersRes = await payload.find({
      collection: 'partners',
      limit: 10,
    })
    partners = partnersRes.docs
  } catch (error) {
    console.warn('Failed to fetch from Payload CMS, using fallback data:', error)
  }

  const fallbackRealisations: DisplayRealisation[] = [
    {
      id: 'fallback-1',
      title: 'Rénovation complète appartement Haussmannien & parquet chêne',
      slug: 'renovation-appartement-haussmannien',
      pole: 'renovation',
      summary: 'Remise à neuf complète d\'un appartement de 90m² avec conservation des moulures, électricité encastrée et isolation thermique.',
      location: 'Paris 8e',
      year: 2024,
      client: 'Particulier',
      imageUrl: VISUALS.renovation.intro.src,
    },
    {
      id: 'fallback-2',
      title: 'Aménagement de parvis, cour extérieure & pavage granit',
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
      title: 'Rénovation complète de bureaux d\'entreprise & second œuvre',
      slug: 'renovation-bureaux-entreprise',
      pole: 'renovation',
      summary: 'Cloisonnement acoustique, peinture aux normes RSE et pose de sols souples pour un espace coworking.',
      location: 'Boulogne-Billancourt (92)',
      year: 2024,
      client: 'Professionnel',
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop',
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

  const socialWallImages: SocialWallImage[] = displayRealisations
    .map((project) => {
      const url = project.gallery?.[0]?.sizes?.card?.url || project.gallery?.[0]?.url || project.imageUrl
      const alt = project.gallery?.[0]?.alt || project.title
      return url ? { url, alt } : null
    })
    .filter((img): img is SocialWallImage => img !== null)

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

      {/* 1. Hero — vitrine animée des domaines d'expertise */}
      <HeroShowcase />

      {/* Ligne de séparation verte GIC */}
      <div className="h-[6px] w-full bg-[#719363] relative z-10 shadow-sm" />

      {/* 2. Nos 2 Grands Pôles d'activité (Clair) */}
      <section id="expertise" className="scroll-mt-24 pt-10 sm:pt-14 pb-20 sm:pb-28 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Expertise BTP & Aménagement"
            title="Nos deux grands pôles"
            highlight="d'intervention"
            subtitle="Des équipes qualifiées pour la rénovation de bâtiments ainsi que la réalisation de voiries et d'aménagements extérieurs."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-12">
            {/* Pole 1: Rénovation */}
            <Reveal delay={0} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 border border-slate-100 flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={VISUALS.renovation.hero.src}
                  alt={VISUALS.renovation.hero.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1c2419]/70 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-xs font-bold uppercase tracking-wider text-white bg-[#345030] px-3 py-1.5 rounded-lg shadow">
                  Intérieurs & Second Œuvre
                </span>
              </div>
              <div className="p-8 sm:p-10 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-2xl font-black text-[#3C3C3B] mb-3 group-hover:text-[#345030] transition-colors">
                    Rénovation Intérieure & Réhabilitation
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed text-sm sm:text-base">
                    Rénovation globale ou partielle d&apos;appartements, maisons et locaux professionnels. Reprise de structures, isolation thermique, électricité et finitions haut de gamme.
                  </p>
                  <ul className="space-y-2.5 mb-8 text-sm text-slate-700">
                    <li className="flex items-center">
                      <span className="text-[#719363] mr-2.5 font-bold">✓</span> Gros œuvre, cloisons & isolation phonique
                    </li>
                    <li className="flex items-center">
                      <span className="text-[#719363] mr-2.5 font-bold">✓</span> Remise aux normes électricité & plomberie
                    </li>
                    <li className="flex items-center">
                      <span className="text-[#719363] mr-2.5 font-bold">✓</span> Sols nobles, carrelages & menuiseries
                    </li>
                  </ul>
                </div>
                <Link
                  href="/renovation-interieure"
                  className="w-full py-4 px-6 rounded-xl bg-[#345030] text-white hover:bg-[#719363] font-bold transition-all text-center flex items-center justify-between shadow-md"
                >
                  <span>Découvrir la Rénovation</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            {/* Pole 2: VRD */}
            <Reveal delay={150} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 border border-slate-100 flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={VISUALS.vrd.hero.src}
                  alt={VISUALS.vrd.hero.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1c2419]/70 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-xs font-bold uppercase tracking-wider text-white bg-[#345030] px-3 py-1.5 rounded-lg shadow">
                  Voirie & Espaces Extérieurs
                </span>
              </div>
              <div className="p-8 sm:p-10 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-2xl font-black text-[#3C3C3B] mb-3 group-hover:text-[#345030] transition-colors">
                    VRD & Aménagements Extérieurs
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed text-sm sm:text-base">
                    Terrassement, viabilisation de parcelles, pavage et création d&apos;espaces extérieurs contemporains pour les collectivités, professionnels et particuliers.
                  </p>
                  <ul className="space-y-2.5 mb-8 text-sm text-slate-700">
                    <li className="flex items-center">
                      <span className="text-[#719363] mr-2.5 font-bold">✓</span> Terrassement, dalles béton & assainissement
                    </li>
                    <li className="flex items-center">
                      <span className="text-[#719363] mr-2.5 font-bold">✓</span> Voirie en enrobé & pavage d&apos;accès
                    </li>
                    <li className="flex items-center">
                      <span className="text-[#719363] mr-2.5 font-bold">✓</span> Parvis, terrasses & maçonnerie paysagère
                    </li>
                  </ul>
                </div>
                <Link
                  href="/vrd-amenagements-exterieurs"
                  className="w-full py-4 px-6 rounded-xl bg-[#345030] text-white hover:bg-[#719363] font-bold transition-all text-center flex items-center justify-between shadow-md"
                >
                  <span>Découvrir le pôle VRD</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Bandeau Chiffres Clés Animés */}
      <StatCounters />

      {/* 5. Processus Methodologique 4 Étapes (Sombre) */}
      <ProcessSteps />

      {/* 6. Partenaires & Références */}
      <PartnerMarquee partners={displayPartners} />

      {/* 7. Réalisations Récentes (Grille Asymétrique Éditoriale) */}
      <section className="relative py-12 sm:py-16 bg-gradient-to-b from-white via-[#f6f9f5] to-[#edf3eb] border-b border-slate-200/80 overflow-hidden">
        {/* Subtle architectural atmosphere & blueprint background */}
        <div className="absolute inset-0 bg-gic-blueprint opacity-[0.035] pointer-events-none" />
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#719363]/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#345030]/10 blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.25em] mb-3 text-[#719363]">
                  <span className="h-px w-6 bg-[#719363]" />
                  Portfolio & Chantiers
                </p>
                <h2 className="font-heading font-black uppercase text-2xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.1] text-[#3C3C3B]">
                  Nos réalisations <span className="text-[#345030]">récentes</span>
                </h2>
              </div>
              <Link
                href="/realisations"
                className="shrink-0 font-bold bg-[#345030] text-white hover:bg-[#719363] rounded-xl px-6 py-3.5 text-sm shadow-sm transition-all inline-flex items-center gap-2 self-start md:self-end"
              >
                <span>Voir tous nos projets</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-600 max-w-3xl text-pretty">
              Une sélection de projets récents illustrant notre savoir-faire technique et notre souci du détail.
            </p>
          </Reveal>

          {/* Editorial Asymmetric Grid: 1 Large Feature Card + 2 Stacked Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Featured Project (Lg: 7 cols) */}
            {displayRealisations[0] && (
              <Reveal className="lg:col-span-7 group relative flex flex-col bg-slate-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 min-h-[420px] lg:min-h-[540px]">
                <Image
                  src={
                    displayRealisations[0].gallery?.[0]?.url ||
                    displayRealisations[0].imageUrl ||
                    VISUALS.renovation.hero.src
                  }
                  alt={displayRealisations[0].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141b12] via-[#1c2419]/40 to-transparent" />
                
                <div className="relative z-10 mt-auto p-8 sm:p-10 text-white">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#9cbf8c] bg-[#345030]/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                      {displayRealisations[0].pole === 'renovation' ? 'Rénovation' : 'VRD & Extérieurs'}
                    </span>
                    <span className="text-xs text-slate-300 font-semibold">
                      {displayRealisations[0].location} · {displayRealisations[0].year}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black leading-tight text-white group-hover:text-[#9cbf8c] transition-colors">
                    {formatOratoricalText(displayRealisations[0].title)}
                  </h3>
                  <p className="mt-3 text-sm text-slate-200 line-clamp-2 max-w-xl">
                    {displayRealisations[0].summary}
                  </p>
                </div>
                <Link
                  href={`/realisations/${displayRealisations[0].slug}`}
                  aria-label={displayRealisations[0].title}
                  className="absolute inset-0 z-20"
                />
              </Reveal>
            )}

            {/* Secondary Stacked Projects (Lg: 5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              {displayRealisations.slice(1, 3).map((project, idx) => {
                const imageSrc =
                  project.gallery?.[0]?.url ||
                  project.imageUrl ||
                  (idx === 0 ? VISUALS.vrd.hero.src : VISUALS.renovation.intro.src)

                return (
                  <Reveal
                    key={project.id}
                    delay={(idx + 1) * 150}
                    className="group relative flex flex-col sm:flex-row bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 h-full"
                  >
                    <div className="relative aspect-[4/3] sm:w-2/5 shrink-0 bg-slate-100 overflow-hidden">
                      <Image
                        src={imageSrc}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 30vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex flex-col justify-between flex-grow">
                      <div>
                        <span className="text-[11px] font-bold text-[#719363] uppercase tracking-wider">
                          {project.pole === 'renovation' ? 'Rénovation' : 'VRD & Extérieurs'}
                        </span>
                        <h4 className="text-base font-bold text-[#3C3C3B] mt-1 line-clamp-2 group-hover:text-[#345030] transition-colors">
                          {formatOratoricalText(project.title)}
                        </h4>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                        <span className="flex items-center gap-1 font-medium">
                          <MapPin className="h-3.5 w-3.5 text-[#719363]" /> {project.location}
                        </span>
                        <span className="font-bold text-[#3C3C3B]">{project.year}</span>
                      </div>
                    </div>
                    <Link
                      href={`/realisations/${project.slug}`}
                      aria-label={project.title}
                      className="absolute inset-0 z-20"
                    />
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Mur Social / Visuels de réalisations */}
      <SocialWall fallbackImages={socialWallImages} />

      {/* 9. Bandeau CTA Devis & Contact Final */}
      <CtaBand telephone={organization.telephone} />
    </div>
  )
}
