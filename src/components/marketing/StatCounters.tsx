'use client'

import React, { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import { cn } from '@/lib/utils'

// TODO: Chiffres clés à faire valider / compléter par le client GIC
const STATS = [
  {
    value: '2019',
    prefix: 'Depuis ',
    suffix: '',
    label: 'Création & Exigence',
    detail: 'Plus de 5 ans d’expérience en BTP et aménagement en Île-de-France.',
  },
  {
    value: '3',
    prefix: '',
    suffix: ' profils',
    label: 'Clientèle accompagnée',
    detail: 'Particuliers, entreprises privées et collectivités publiques.',
  },
  {
    value: '10',
    prefix: '',
    suffix: ' ans',
    label: 'Garantie Décennale',
    detail: 'Tous nos ouvrages sont couverts par une assurance décennale solide.',
  },
  {
    value: '100%',
    prefix: '',
    suffix: '',
    label: 'Île-de-France',
    detail: 'Intervention sur les 8 départements de la région francilienne.',
  },
]

export interface StatCountersProps {
  className?: string
}

export default function StatCounters({ className }: StatCountersProps) {
  const [hasAnimated, setHasAnimated] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasAnimated(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={containerRef}
      className={cn(
        'py-12 sm:py-16 bg-[#345030] text-white relative isolate overflow-hidden border-y border-white/10',
        className
      )}
    >
      <div className="absolute inset-0 -z-10 gic-blueprint opacity-[0.1] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-6 xl:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {STATS.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 100}>
              <div className={cn('pt-6 sm:pt-0 flex flex-col items-center sm:items-start text-center sm:text-left min-w-0', idx !== 0 && 'sm:pl-6 lg:pl-8')}>
                <div className="flex flex-wrap items-baseline justify-center sm:justify-start gap-1 font-heading">
                  {stat.prefix && (
                    <span className="text-xl sm:text-2xl lg:text-xl xl:text-2xl font-bold text-white/90">
                      {stat.prefix}
                    </span>
                  )}
                  <span
                    className={cn(
                      'text-3xl sm:text-4xl lg:text-3xl xl:text-5xl font-black transition-all duration-1000 text-[#9cbf8c]',
                      hasAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    )}
                  >
                    {stat.value}
                  </span>
                  {stat.suffix && (
                    <span className="text-base sm:text-lg lg:text-base xl:text-xl font-bold text-white/80">
                      {stat.suffix}
                    </span>
                  )}
                </div>
                <h4 className="mt-2 text-xs sm:text-sm font-bold text-white uppercase tracking-wider truncate w-full">
                  {stat.label}
                </h4>
                <p className="mt-1 text-xs text-slate-200 leading-relaxed max-w-xs">
                  {stat.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
