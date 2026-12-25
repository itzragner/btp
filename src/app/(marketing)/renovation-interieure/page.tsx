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
  Layers,
  Zap,
  Paintbrush,
  ShieldAlert,
  Sparkles,
  ArrowRight,
  HelpCircle,
  MapPin,
} from 'lucide-react'

export const metadata = {
  title: 'Rénovation Intérieure & Second Œuvre — GIC Constructions',
  description: 'Projets de rénovation complète, second œuvre, isolation et finitions sur-mesure pour appartements, maisons et bureaux en Île-de-France.',
}

export default async function RenovationInterieurePage() {
  const organization = await getOrganization()

  const services = [
    {
      icon: Layers,
      title: 'Gros Œuvre & Cloisonnement',
      description: 'Ouvertures de murs porteurs, pose de pannes métalliques IPN, cloisons acoustiques et faux-plafonds suspendus.',
    },
    {
      icon: Zap,
      title: 'Électricité & Fluides',
      description: 'Mise aux normes NF C 15-100, câblage réseaux, plomberie encastrée et systèmes de chauffage / VMC.',
    },
    {
      icon: ShieldAlert,
      title: 'Isolation Thermique & Phonique',
      description: 'Isolation des murs par l’intérieur (ITI), doublage thermo-acoustique et remplacement de menuiseries.',
    },
    {
      icon: Paintbrush,
      title: 'Peinture & Finitions',
      description: 'Ratissage complet, peintures mates et satinées dépolluantes, enduits décoratifs et finitions soignées.',
    },
    {
      icon: Sparkles,
      title: 'Revêtements de Sols & Faïences',
      description: 'Pose de parquets massifs ou contrecollés, carrelages grand format, bétons cirés et crédences sur-mesure.',
    },
  ]

  const faqItems = [
    {
      question: 'Combien de temps dure une rénovation intérieure complète ?',
      answer: 'La durée varie selon la surface et l’ampleur des travaux. Un planning détaillé est fixé dès la phase d’étude avant le démarrage du chantier.',
    },
    {
      question: 'Prenez-vous en charge la totalité des corps d’état ?',
      answer: 'Oui, GIC est votre interlocuteur unique. Nos conducteurs de travaux coordonnent tous les corps d’état (maçonnerie, électricité, plomberie, peinture, sols).',
    },
    {
      question: 'Les travaux sont-ils couverts par la garantie décennale ?',
      answer: 'Absolument. Tous nos ouvrages de structure et de second œuvre sont couverts par notre assurance décennale et responsabilité civile professionnelle.',
    },
  ]

  return (
    <div className="flex flex-col w-full bg-white text-[#3C3C3B]">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="Pôle Expertise · Second Œuvre"
        title="Rénovation Intérieure"
        highlight="& Réhabilitation d’Exception"
        description="Spécialiste de la rénovation intégrale, GIC conçoit et façonne des espaces de vie et de travail contemporains, fonctionnels et durables."
        image={VISUALS.renovation.hero.src}
        imageAlt={VISUALS.renovation.hero.alt}
        breadcrumbs={
          <Breadcrumbs items={[{ label: 'Rénovation Intérieure' }]} />
        }
        actions={
          <Link
            href="/devis?pole=renovation"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#719363] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#345030]"
          >
            Estimer mon projet de rénovation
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
                eyebrow="Savoir-Faire & Exigence"
                title="Des intérieurs repensés"
                highlight="avec précision"
                className="mb-4"
              />
              <p className="text-base sm:text-lg leading-relaxed text-slate-600">
                Que ce soit pour la réhabilitation complète d’un bâtiment, la transformation de locaux professionnels ou la rénovation d’un appartement Haussmannien, nos équipes d’artisans et d’ingénieurs mettent leur rigueur au service de votre projet.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Chaque projet bénéficie d’un suivi dédié par un conducteur de travaux d’expérience, garantissant la qualité d’exécution, le choix de matériaux durables et le respect strict des normes de sécurité.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-semibold text-[#3C3C3B]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#719363]" />
                  Suivi de chantier rigoureux
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#719363]" />
                  Matériaux certifiés NF & RSE
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#719363]" />
                  Garantie décennale appliquée
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#719363]" />
                  Intervention en Île-de-France
                </div>
              </div>
            </div>

            {/* Colonne droite : Photo avec cadre décalé en filet #719363 */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-3 rounded-3xl border-2 border-[#719363] translate-x-2 translate-y-2 -z-10" />
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={VISUALS.renovation.intro.src}
                  alt={VISUALS.renovation.intro.alt}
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
            eyebrow="Nos Services Rénovation"
            title="Une gamme complète de prestations"
            subtitle="Nos compagnons et techniciens interviennent sur tous les postes de second œuvre."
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
        eyebrow="Notre Démarche"
        title="Comment se déroule votre chantier :"
        subtitle="Un accompagnement transparent de la première visite technique jusqu’à la livraison."
      />

      {/* 5. Exemples de Réalisations liées */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Projets Rénovation"
            title="Dernières rénovations livrées"
            subtitle="Découvrez une sélection de chantiers de rénovation achevés par GIC."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {[
              {
                title: 'Rénovation complète Haussmannien',
                location: 'Paris 8e',
                year: '2024',
                image: VISUALS.renovation.intro.src,
                summary: 'Réhabilitation de 90m², parquet chêne et cloisons acoustiques.',
              },
              {
                title: 'Aménagement de bureaux professionnels',
                location: 'Boulogne-Billancourt',
                year: '2024',
                image: VISUALS.renovation.hero.src,
                summary: 'Cloisonnement vitré, éclairage LED intégré et sols PVC RSE.',
              },
              {
                title: 'Rénovation de maison contemporaine',
                location: 'Versailles',
                year: '2023',
                image: VISUALS.about.profiles.particuliers.src,
                summary: 'Ouverture de porteurs, isolation thermique ITI et peinture mate.',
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
                      Rénovation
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
            title="Vos questions sur la rénovation"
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
