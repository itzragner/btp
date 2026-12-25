import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import PageHero from '@/components/marketing/PageHero'
import SectionHeading from '@/components/marketing/SectionHeading'
import PartnerMarquee, { type DisplayPartner } from '@/components/marketing/PartnerMarquee'
import CtaBand from '@/components/marketing/CtaBand'
import Reveal from '@/components/marketing/Reveal'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import JsonLd from '@/components/seo/JsonLd'
import { VISUALS } from '@/lib/visuals'
import { getOrganization, formatPhoneDisplay, whatsappUrl } from '@/lib/seo/organization'
import {
  Award,
  UserCheck,
  ShieldCheck,
  HeartHandshake,
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  FileCheck,
  MessageCircle,
} from 'lucide-react'
import type { Metadata } from 'next'
import type { Partner } from '@/payload-types'

export async function generateMetadata(): Promise<Metadata> {
  const { legalName } = await getOrganization()
  return {
    title: 'À Propos de GIC — Bâtir avec exigence depuis 2019',
    description: `${legalName} : entreprise de BTP, rénovation et travaux publics en Île-de-France. Découvrez notre histoire, nos expertises et contactez nos équipes.`,
  }
}

const TIMELINE_EVENTS = [
  {
    year: '2019',
    title: 'Création de GIC',
    description:
      'Fondation de GIC avec la volonté d’allier exigence technique et accompagnement personnalisé.',
  },
  {
    year: '2021',
    title: 'Développement du pôle VRD',
    description:
      'Structuration des équipes d’infrastructures et investissement dans des engins de voirie et terrassement.',
  },
  {
    year: '2023',
    title: 'Grands Marchés Tertiaires & Collectivités',
    description:
      'Obtention de marchés d’aménagement et réhabilitation pour des acteurs majeurs en Île-de-France.',
  },
  {
    year: 'Aujourd’hui',
    title: 'Une expertise globale reconnue',
    description:
      'Des dizaines de chantiers livrés chaque année en second œuvre et aménagement extérieur.',
  },
]

// Sans ceci, la page est figée en statique au build : les coordonnées et horaires édités depuis
// /admin (Coordonnées de l'entreprise) n'y apparaîtraient jamais. Aussi servie sur /contact.
export const revalidate = 60

export default async function AProposPage() {
  const organization = await getOrganization()
  let partners: Partner[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const partnersRes = await payload.find({
      collection: 'partners',
      limit: 10,
    })
    partners = partnersRes.docs
  } catch (error) {
    console.warn('Failed to fetch partners, using fallback data:', error)
  }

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

  const displayPartners: DisplayPartner[] =
    partners.length > 0
      ? partners.map((p) => {
          const url = typeof p.logo === 'object' && p.logo ? p.logo.url : undefined
          const fallback = fallbackPartners.find((f) => f.name.toLowerCase() === p.name.toLowerCase())
          return {
            name: p.name,
            logoUrl: url || fallback?.logoUrl,
          }
        })
      : fallbackPartners

  const savoirFaire = [
    'Rénovation globale d’intérieurs & second œuvre',
    'Structure, gros œuvre & maçonnerie',
    'Voiries & Réseaux Divers (VRD)',
    'Terrassement de plateformes & viabilisation',
    'Aménagements urbains, minéraux & paysagers',
    'Électricité aux normes NF C 15-100 & plomberie',
    'Revêtements de sols nobles, parquets & faïences',
    'Isolation thermique par l’intérieur (ITI)',
  ]

  const values = [
    {
      icon: Award,
      title: 'Exigence de Qualité',
      description: 'Matériaux certifiés NF/RSE et respect strict des règles de l’art (DTU, normes bâtiment).',
    },
    {
      icon: UserCheck,
      title: 'Interlocuteur Unique',
      description: 'Un conducteur de travaux dédié pilote votre projet du premier devis jusqu’à la livraison.',
    },
    {
      icon: ShieldCheck,
      title: 'Garantie Décennale',
      description: 'Tous nos ouvrages sont couverts par une assurance responsabilité civile et décennale solide.',
    },
    {
      icon: HeartHandshake,
      title: 'Transparence & Rigueur',
      description: 'Chiffrage détaillé poste par poste et respect des engagements de planning contractuel.',
    },
  ]

  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: organization.brandName,
    legalName: organization.legalName,
    areaServed: organization.serviceArea,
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

      {/* 1. Page Hero Fusionné */}
      <PageHero
        eyebrow="Histoire, Valeurs & Contact"
        title="À Propos de GIC"
        highlight="& Bâtir avec Exigence"
        description="Fondée en 2019, GIC réunit sous une même enseigne le second œuvre et les travaux publics pour concrétiser tous vos projets avec rigueur."
        image={VISUALS.about.hero.src}
        imageAlt={VISUALS.about.hero.alt}
        breadcrumbs={<Breadcrumbs items={[{ label: 'À Propos' }]} />}
        actions={
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#719363] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#345030]"
          >
            Contacter nos équipes au siège
            <ArrowRight className="h-4 w-4" />
          </a>
        }
      />

      {/* 2. Section Coordonnées & Contact Direct */}
      <section id="contact" className="scroll-mt-24 py-10 sm:py-14 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Écoute & Proximité"
            title="Nos Coordonnées"
            highlight="& Siège Social"
            subtitle="Vous avez un projet de construction, de rénovation ou d'aménagement VRD ? Contactez directement nos équipes."
            align="center"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
            {/* Card 1: Coordonnées Directes */}
            <Reveal className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold font-heading text-[#3C3C3B] mb-6 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#719363]" />
                  Nos Coordonnées
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-xl bg-[#345030]/10 text-[#345030] flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Téléphone direct</p>
                      <a
                        href={`tel:${organization.telephone}`}
                        className="text-base font-bold text-[#345030] hover:underline transition-colors mt-0.5 block"
                      >
                        {formatPhoneDisplay(organization.telephone)}
                      </a>
                    </div>
                  </div>

                  {organization.whatsapp && (
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-xl bg-[#345030]/10 text-[#345030] flex items-center justify-center shrink-0">
                        <MessageCircle className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">WhatsApp</p>
                        <a
                          href={whatsappUrl(organization.whatsapp)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base font-bold text-[#345030] hover:underline transition-colors mt-0.5 block"
                        >
                          {formatPhoneDisplay(organization.whatsapp)}
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-xl bg-[#345030]/10 text-[#345030] flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Email général</p>
                      <a
                        href={`mailto:${organization.email}`}
                        className="text-base font-bold text-[#3C3C3B] hover:text-[#345030] transition-colors mt-0.5 block"
                      >
                        {organization.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-xl bg-[#345030]/10 text-[#345030] flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Siège social</p>
                      <p className="text-sm font-bold text-[#3C3C3B] leading-snug mt-0.5">
                        {organization.address.streetAddress}<br />
                        {organization.address.postalCode} {organization.address.addressLocality}
                      </p>
                      {organization.serviceArea && (
                        <p className="text-xs text-slate-500 mt-1">Zone d&apos;intervention : {organization.serviceArea}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 2: Horaires d'Ouverture */}
            <Reveal delay={120} className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold font-heading text-[#3C3C3B] mb-6 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#719363]" />
                  Horaires d&apos;Ouverture
                </h2>
                <div className="space-y-6">
                  {organization.openingHoursRows.map((row, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-xl bg-[#345030]/10 text-[#345030] flex items-center justify-center shrink-0">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">{row.label}</p>
                        <p className="text-base font-bold text-[#3C3C3B] mt-0.5">{row.schedule}</p>
                        {row.note && <p className="text-xs text-slate-400 mt-2">{row.note}</p>}
                      </div>
                    </div>
                  ))}

                  <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600 font-semibold">
                    <p className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-[#719363]" /> Garantie Décennale sur tous nos ouvrages
                    </p>
                    <p className="flex items-center gap-2">
                      <FileCheck className="h-4 w-4 text-[#719363]" /> Réponse sous 48h sur les demandes de chiffrage
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 3: Orientation Devis */}
            <Reveal delay={240} className="p-8 rounded-2xl bg-[#345030] text-white shadow-lg flex flex-col justify-between relative overflow-hidden">
              <div className="absolute inset-0 -z-10 gic-blueprint opacity-[0.1]" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#9cbf8c] bg-white/10 px-3 py-1 rounded-md inline-block mb-4">
                  Chiffrage Rapide
                </span>
                <h2 className="text-2xl font-bold font-heading text-white mb-3">
                  Vous souhaitez un Devis ?
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed mb-6">
                  Pour une étude de chiffrage personnalisée, complétez notre formulaire en ligne. Nos chargés d&apos;affaires l&apos;analysent directement.
                </p>
              </div>

              <Link
                href="/devis"
                className="w-full inline-flex items-center justify-center gap-2 font-bold bg-[#719363] hover:bg-[#9cbf8c] hover:text-[#1c2419] text-white rounded-xl py-4 text-center transition-all shadow-md"
              >
                <span>Accéder au formulaire de devis</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          {/* Carte Zone d'Intervention Île-de-France */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50 rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="lg:col-span-6 p-8 sm:p-12 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#719363]">
                Périmètre Géographique
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#3C3C3B]">
                Intervention dans toute <span className="whitespace-nowrap">l&apos;Île-de-France</span>
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Nos équipes de compagnons et conducteurs de travaux se déplacent dans les 8 départements franciliens : Paris (75), Hauts-de-Seine (92), Seine-Saint-Denis (93), Val-de-Marne (94), Seine-et-Marne (77), Yvelines (78), Essonne (91) et Val-d&apos;Oise (95).
              </p>
              <div className="pt-2">
                <Link
                  href="/devis"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#345030] hover:text-[#719363]"
                >
                  Vérifier la faisabilité de votre projet
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative aspect-[16/10] sm:aspect-[2/1] lg:aspect-auto h-full min-h-[280px]">
              <Image
                src={VISUALS.contact.map.src}
                alt={VISUALS.contact.map.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-transparent to-transparent hidden lg:block" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Section Manifeste */}
      <section className="py-10 sm:py-14 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#719363]">
              Notre Philosophie
            </span>
            <blockquote className="mt-6 font-heading font-black text-2xl sm:text-4xl lg:text-5xl text-[#3C3C3B] leading-tight tracking-tight max-w-4xl mx-auto">
              « Maîtriser le geste technique, valoriser le patrimoine et concevoir des espaces durables pour chaque projet. »
            </blockquote>
            <div className="mt-8 h-1 w-20 bg-[#719363] mx-auto rounded-full" />
            <p className="mt-8 text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
              Fondée en 2019, GIC s&apos;est développée autour d&apos;une ligne directrice claire : offrir un accompagnement d&apos;ingénierie et de réalisation rigoureux, sans compromis sur la qualité des finitions ni sur les délais.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. Solutions par Profil (Particuliers / Pros / Collectivités) */}
      <section className="py-10 sm:py-14 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Partenaires & Clients"
            title="Des solutions adaptées"
            highlight="à chaque profil"
            subtitle="Nous intervenons avec la même réactivité et la même rigueur auprès des particuliers, des entreprises et des acteurs publics."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: 'Particuliers',
                subtitle: 'Résidences & Maisons',
                image: VISUALS.about.profiles.particuliers.src,
                description:
                  'Rénovation intégrale d’appartements, aménagement de séjours, isolation moderne, pavage d’allées et terrasses extérieurs.',
              },
              {
                title: 'Professionnels',
                subtitle: 'Bureaux & Tertiaire',
                image: VISUALS.about.profiles.professionnels.src,
                description:
                  'Réaménagement de bureaux, cloisons acoustiques, rénovation de halls, voiries d’accès et espaces de stationnement.',
              },
              {
                title: 'Collectivités',
                subtitle: 'Espaces Publics & Voirie',
                image: VISUALS.about.profiles.collectivites.src,
                description:
                  'Aménagement de parvis, réseaux d’assainissement pluvial, bordures de voirie et réhabilitation d’équipements publics.',
              },
            ].map((profile, idx) => (
              <Reveal key={profile.title} delay={idx * 120}>
                <div className="group h-full flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    <Image
                      src={profile.image}
                      alt={profile.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 text-xs font-bold uppercase tracking-wider text-white bg-[#345030] px-3 py-1 rounded-md shadow">
                      {profile.subtitle}
                    </span>
                  </div>
                  <div className="p-8 flex flex-col justify-between flex-grow">
                    <div>
                      <h3 className="text-xl font-bold font-heading text-[#3C3C3B] mb-3 group-hover:text-[#345030] transition-colors">
                        {profile.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{profile.description}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-100">
                      <Link
                        href="/devis"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#719363] group-hover:text-[#345030]"
                      >
                        Estimer mon projet
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Engagements */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Nos Engagements"
            title="Les 4 piliers de notre entreprise"
            subtitle="Une approche de constructeur responsable centrée sur la confiance et l’excellence."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-12">
            {values.map((val, idx) => {
              const Icon = val.icon
              return (
                <Reveal key={val.title} delay={idx * 100}>
                  <div className="h-full p-8 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="h-12 w-12 rounded-xl bg-[#345030] text-[#9cbf8c] flex items-center justify-center mb-6">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-bold font-heading text-[#3C3C3B] mb-3">{val.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-16 bg-slate-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute inset-0 -z-10 gic-blueprint opacity-[0.08]" />
            <div className="max-w-3xl">
              <h3 className="text-xl sm:text-2xl font-bold font-heading mb-6 text-[#9cbf8c]">
                Notre Savoir-Faire Global :
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {savoirFaire.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm text-slate-200">
                    <CheckCircle2 className="h-5 w-5 text-[#9cbf8c] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Frise Chronologique */}
      <section className="py-10 sm:py-14 bg-slate-50 border-t border-slate-100">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Historique & Évolution"
            title="Notre parcours depuis 2019"
            align="center"
          />

          <div className="relative mt-16 space-y-8 before:absolute before:inset-0 before:left-1/2 before:-translate-x-1/2 before:w-0.5 before:bg-[#719363]/30 hidden sm:block">
            {TIMELINE_EVENTS.map((evt, idx) => {
              const isEven = idx % 2 === 0
              return (
                <div key={evt.year} className="relative flex items-center justify-between">
                  <div className={`w-1/2 ${isEven ? 'pr-12 text-right' : 'pl-12 order-2'}`}>
                    <span className="text-2xl font-black font-heading text-[#345030]">{evt.year}</span>
                    <h4 className="text-lg font-bold text-[#3C3C3B] mt-1">{evt.title}</h4>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{evt.description}</p>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 h-5 w-5 rounded-full bg-[#345030] border-4 border-white shadow-md z-10" />
                  <div className={`w-1/2 ${isEven ? 'order-2' : ''}`} />
                </div>
              )
            })}
          </div>

          <div className="space-y-6 sm:hidden mt-8">
            {TIMELINE_EVENTS.map((evt) => (
              <div key={evt.year} className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-xl font-black font-heading text-[#345030]">{evt.year}</span>
                <h4 className="text-base font-bold text-[#3C3C3B] mt-1">{evt.title}</h4>
                <p className="text-sm text-slate-600 mt-2">{evt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Partenaires Marquee */}
      <PartnerMarquee partners={displayPartners} />

      {/* 8. CTA Band */}
      <CtaBand telephone={organization.telephone} />
    </div>
  )
}
