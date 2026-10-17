import React from 'react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { FileText, Calendar, HardHat, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

const STEPS = [
  {
    number: '01',
    icon: FileText,
    title: 'Étude & Devis sur-mesure',
    description: 'Analyse technique du site, chiffrage précis et propositions d’optimisation budgétaire et technique sous 48h.',
  },
  {
    number: '02',
    icon: Calendar,
    title: 'Planification & Préparation',
    description: 'Établissement du planning prévisionnel, obtention des autorisations et approvisionnement des matériaux.',
  },
  {
    number: '03',
    icon: HardHat,
    title: 'Exécution & Suivi rigoureux',
    description: 'Conduite des travaux par nos équipes qualifiées, contrôles qualité et réunions de chantier régulières.',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Réception & Garanties',
    description: 'Livraison dans le respect des délais, remise du dossier des ouvrages exécutés (DOE) et garanties légales.',
  },
]

export interface ProcessStepsProps {
  eyebrow?: string
  title?: string
  subtitle?: string
  variant?: 'dark' | 'light'
  className?: string
}

export default function ProcessSteps({
  eyebrow = 'Méthodologie & Rigueur',
  title = 'Du terrassement aux finitions :',
  subtitle = 'Un processus structuré pour garantir la maîtrise des coûts, des délais et des exigences techniques.',
  variant = 'dark',
  className,
}: ProcessStepsProps) {
  const isDark = variant === 'dark'

  return (
    <section
      className={cn(
        'py-16 sm:py-24 relative isolate overflow-hidden',
        isDark ? 'bg-[#1c2419] text-white' : 'bg-slate-50 text-[#3C3C3B]',
        className
      )}
    >
      {isDark && (
        <>
          <div className="absolute inset-0 -z-10 gic-blueprint opacity-[0.06] pointer-events-none" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#141b12] via-transparent to-[#141b12]" />
        </>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          highlight="notre engagement en 4 étapes"
          subtitle={subtitle}
          variant={isDark ? 'dark' : 'light'}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-12">
          {STEPS.map((step, idx) => {
            const Icon = step.icon
            return (
              <Reveal key={step.number} delay={idx * 120}>
                <div
                  className={cn(
                    'relative h-full flex flex-col p-8 rounded-2xl border transition-all duration-300 group hover:-translate-y-1',
                    isDark
                      ? 'bg-white/[0.04] border-white/10 hover:border-[#9cbf8c]/40 hover:bg-white/[0.07]'
                      : 'bg-white border-slate-200 shadow-sm hover:border-[#719363]/40 hover:shadow-md'
                  )}
                >
                  {/* Step number badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={cn(
                        'text-3xl font-heading font-black tracking-wider',
                        isDark ? 'text-[#9cbf8c]' : 'text-[#719363]'
                      )}
                    >
                      {step.number}
                    </span>
                    <div
                      className={cn(
                        'h-12 w-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110',
                        isDark
                          ? 'bg-[#345030] text-[#9cbf8c]'
                          : 'bg-slate-100 text-[#345030]'
                      )}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  <h3
                    className={cn(
                      'text-lg font-bold font-heading mb-3',
                      isDark ? 'text-white' : 'text-[#3C3C3B]'
                    )}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={cn(
                      'text-sm leading-relaxed mt-auto',
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    )}
                  >
                    {step.description}
                  </p>

                  {/* Connective line indicator */}
                  {idx < STEPS.length - 1 && (
                    <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
                      <span className={cn('block h-px w-8', isDark ? 'bg-white/20' : 'bg-slate-300')} />
                    </div>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
