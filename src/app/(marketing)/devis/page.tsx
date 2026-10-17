import DevisForm from '@/components/marketing/DevisForm'
import PageHero from '@/components/marketing/PageHero'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { VISUALS } from '@/lib/visuals'
import { ShieldCheck, Clock, CheckCircle2, FileText, ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Demande de Devis Gratuit — GIC Constructions',
  description: 'Estimez gratuitement le coût de vos travaux de rénovation intérieure ou d’aménagements extérieurs / VRD en Île-de-France. Étude sous 48h ouvrées.',
}

interface PageProps {
  searchParams: Promise<{
    pole?: string
    ref?: string
  }>
}

export default async function DevisPage({ searchParams }: PageProps) {
  const { pole } = await searchParams
  const defaultPole = pole === 'vrd' ? 'vrd' : 'renovation'

  return (
    <div className="flex flex-col w-full bg-slate-50 text-[#3C3C3B]">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="Étude & Chiffrage Gratuit"
        title="Demander un Devis"
        highlight="Étude Gratuite & Sur-Mesure"
        description="Spécialiste de l'accompagnement BTP, GIC étudie votre projet de rénovation ou VRD et vous transmet une estimation sous 48h."
        image={VISUALS.contact.hero.src}
        imageAlt="Devis travaux BTP GIC"
        breadcrumbs={<Breadcrumbs items={[{ label: 'Demande de Devis' }]} />}
        actions={
          <a
            href="#formulaire"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#719363] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#345030]"
          >
            Remplir le formulaire de devis
            <ArrowRight className="h-4 w-4" />
          </a>
        }
      />

      {/* 2. Form & Reassurance Column */}
      <section id="formulaire" className="py-12 sm:py-20 relative z-30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Form Card (Lg: 8 cols) */}
            <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xl">
              <DevisForm defaultPole={defaultPole as 'renovation' | 'vrd'} />
            </div>

            {/* Reassurance Sidebar (Lg: 4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#719363] mb-6">
                  Nos Engagements Devis
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-xl bg-[#345030]/10 text-[#345030] flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#3C3C3B]">Réponse sous 48h</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Un chargé d&apos;affaires dédié examine vos pièces et reprend contact avec vous.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-xl bg-[#345030]/10 text-[#345030] flex items-center justify-center shrink-0">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#3C3C3B]">Chiffrage Gratuit & Détaillé</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Aucun engagement financier. Devis clair poste par poste sans frais cachés.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-xl bg-[#345030]/10 text-[#345030] flex items-center justify-center shrink-0">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#3C3C3B]">Garantie Décennale</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Couverture légale complète pour vos travaux de structure et second œuvre.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 space-y-2">
                  <p className="text-xs font-semibold text-[#3C3C3B] flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#719363]" /> Confidentialité garantie
                  </p>
                  <p className="text-xs font-semibold text-[#3C3C3B] flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#719363]" /> Intervention en Île-de-France
                  </p>
                </div>
              </div>

              <div className="bg-[#1c2419] text-white rounded-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 -z-10 gic-blueprint opacity-[0.08]" />
                <h4 className="text-base font-bold font-heading mb-2 text-[#9cbf8c]">
                  Besoin d&apos;un conseil immédiat ?
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Vous pouvez également contacter notre secrétariat administratif par téléphone du lundi au vendredi de 8h à 18h.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
