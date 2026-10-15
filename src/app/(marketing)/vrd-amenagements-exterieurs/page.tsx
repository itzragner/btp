import Link from 'next/link'
import Image from 'next/image'
import PageHero from '@/components/marketing/PageHero'
import SectionHeading from '@/components/marketing/SectionHeading'
import ProcessSteps from '@/components/marketing/ProcessSteps'
import CtaBand from '@/components/marketing/CtaBand'
import Reveal from '@/components/marketing/Reveal'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { VISUALS } from '@/lib/visuals'
import { getOrganization } from '@/lib/seo/organization'
import { formatOratoricalText } from '@/lib/typography'
import {
  Truck,
  Grid,
  Droplets,
  Trees,
  ShieldCheck,
  ArrowRight,
  HelpCircle,
  MapPin,
} from 'lucide-react'

export const metadata = {
  title: 'VRD & Aménagements Extérieurs — GIC Constructions',
  description: 'Travaux de terrassement, voiries, assainissement, pavage et aménagements paysagers pour collectivités, entreprises et particuliers en Île-de-France.',
}

export default async function VrdAmenagementsExterieursPage() {
  const organization = await getOrganization()

  const services = [
    {
      icon: Truck,
      title: 'Terrassement & Viabilisation',
      description: 'Décaissement de parcelles, reprofilage de terrains, remblaiement compacté et préparation des plateformes.',
    },
    {
      icon: Grid,
      title: 'Voiries, Pavage & Enrobés',
      description: 'Création d’accès poids lourds, enrobés à chaud, pose de pavés rustiques ou béton autobloquant et bordures.',
    },
    {
      icon: Droplets,
      title: 'Assainissement & Gestion des Eaux',
      description: 'Pose de réseaux d’eaux usées et pluviales, tranchées techniques, cuves de rétention et noues paysagères.',
    },
    {
      icon: Trees,
      title: 'Parvis & Espaces Minéraux',
      description: 'Aménagement de parvis publics ou privés, dalles sur plots, murets en pierre et intégration végétale.',
    },
    {
      icon: ShieldCheck,
      title: 'Ouvrages d’Art & Clôtures',
      description: 'Murs de soutènement en béton architectonique, clôtures rigides avec dalles de soubassement et accès sécurisés.',
    },
  ]

  const faqItems = [
    {
      question: 'Quels types de terrains pouvez-vous terrasser ?',
      answer: 'Nos engins de chantier et nos chauffeurs expérimentés nous permettent d’intervenir sur tous types de sols, y compris les terrains en pente ou difficiles d’accès.',
    },
    {
      question: 'Réalisez-vous les travaux de réseaux et de raccordements (VRD) ?',
      answer: 'Oui, nous gérons l’ensemble de la viabilisation : réseaux d’eau, électricité, télécom et raccordement au réseau d’assainissement collectif.',
    },
    {
      question: 'Quelles garanties sont appliquées sur les voiries et pavages ?',
      answer: 'Tous les travaux de structure (terrassement, assainissement, soutènement) sont couverts par notre garantie décennale.',
    },
  ]

  return (
    <div className="flex flex-col w-full bg-white text-[#3C3C3B]">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="Pôle Expertise · VRD & Extérieurs"
        title="Aménagements Extérieurs"
        highlight="& Voiries d’Excellence"
        description="Spécialiste des voiries et réseaux divers, GIC conçoit et réalise des infrastructures, terrassements et aménagements paysagers durables."
        image={VISUALS.vrd.hero.src}
        imageAlt={VISUALS.vrd.hero.alt}
        breadcrumbs={
          <Breadcrumbs items={[{ label: 'VRD & Aménagements Extérieurs' }]} />
        }
        actions={
          <Link
            href="/devis?pole=vrd"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#719363] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#345030]"
          >
            Estimer mes travaux VRD
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      {/* 2. Introduction 2 Colonnes avec cadre Vert Sauge */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Colonne gauche : Texte */}
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                eyebrow="Maîtrise Technique & Matériel"
                title="La structuration du terrain"
                highlight="de A à Z"
                className="mb-4"
              />
              <p className="text-base sm:text-lg leading-relaxed text-slate-600">
                La viabilisation et la préparation des sols constituent les fondations invisibles mais indispensables de tout projet d’aménagement pérenne.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Du reprofilage de terrain au coulage de dalles carrossables en passant par le pavage d’allées et l’installation de réseaux pluviaux, GIC apporte la technicité et les engins adaptés à vos contraintes topographiques.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-semibold text-[#3C3C3B]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#719363]" />
                  Engins de terrassement modernes
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#719363]" />
                  Conformité aux normes NF VRD
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#719363]" />
                  Garantie décennale sur les réseaux
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#719363]" />
                  Collectivités, professionnels & particuliers
                </div>
              </div>
            </div>

            {/* Colonne droite : Photo avec cadre décalé en filet #719363 */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-3 rounded-3xl border-2 border-[#719363] translate-x-2 translate-y-2 -z-10" />
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={VISUALS.vrd.intro.src}
                  alt={VISUALS.vrd.intro.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Grille des Prestations */}
      <section className="py-10 sm:py-14 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Nos Prestations VRD"
            title="Savoir-faire terrassement & aménagement"
            subtitle="Des solutions globales pour la création d’accès, le traitement des sols et les espaces publics."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12">
            {services.map((srv, idx) => {
              const Icon = srv.icon
              return (
                <Reveal key={srv.title} delay={idx * 100}>
                  <div className="group h-full p-8 rounded-2xl bg-white border border-slate-200 shadow-sm transition-all duration-300 hover:bg-[#345030] hover:text-white hover:border-[#345030] hover:-translate-y-1 flex flex-col justify-between">
                    <div>
                      <div className="h-12 w-12 rounded-xl bg-slate-100 text-[#345030] flex items-center justify-center mb-6 transition-colors group-hover:bg-white/10 group-hover:text-[#9cbf8c]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-bold font-heading mb-3 text-[#3C3C3B] group-hover:text-white">
                        {srv.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600 group-hover:text-slate-200">
                        {srv.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Méthodologie 4 étapes */}
      <ProcessSteps
        eyebrow="Méthodologie VRD"
        title="Du terrassement à la livraison :"
        subtitle="Un phasage rigoureux pour garantir le compactage, l’évacuation des terres et les finitions."
      />

      {/* 5. Exemples de Réalisations liées */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Chantiers VRD"
            title="Derniers aménagements livrés"
            subtitle="Découvrez nos récentes réalisations de voirie, pavage et terrassement."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {[
              {
                title: 'Aménagement de cour & pavage granit',
                location: 'Meudon (92)',
                year: '2023',
                image: VISUALS.vrd.intro.src,
                summary: 'Pavage rustique et béton désactivé pour accès carrossable.',
              },
              {
                title: 'Voirie & Réseaux d’assainissement',
                location: 'Évry-Courcouronnes (91)',
                year: '2024',
                image: VISUALS.hero[3].src,
                summary: 'Pose de réseaux pluviaux et réfection de chaussée en enrobé.',
              },
              {
                title: 'Création d’un parvis minéral',
                location: 'Nanterre (92)',
                year: '2024',
                image: VISUALS.hero[2].src,
                summary: 'Parvis contemporain mêlant béton lissé et dalles grand format.',
              },
            ].map((p, idx) => (
              <Reveal key={p.title} delay={idx * 120}>
                <div className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-bold text-[#719363] uppercase tracking-wider">
                      VRD & Extérieurs
                    </span>
                    <h3 className="text-lg font-bold text-[#3C3C3B] mt-1 mb-2 group-hover:text-[#345030] transition-colors">
                      {formatOratoricalText(p.title)}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2">{formatOratoricalText(p.summary)}</p>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#719363]" /> {p.location}
                      </span>
                      <span className="font-bold text-[#3C3C3B]">{p.year}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordéon */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Questions Fréquentes"
            title="Vos questions sur le VRD"
            align="center"
          />

          <div className="space-y-4 mt-8">
            {faqItems.map((item) => (
              <div
                key={item.question}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm"
              >
                <h3 className="text-base sm:text-lg font-bold text-[#3C3C3B] flex items-center gap-3">
                  <HelpCircle className="h-5 w-5 text-[#719363] shrink-0" />
                  {item.question}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed pl-8">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA Band */}
      <CtaBand telephone={organization.telephone} />
    </div>
  )
}
