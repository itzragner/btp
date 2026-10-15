import React from 'react'
import Link from 'next/link'
import { ArrowRight, PhoneCall, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CtaBandProps {
  title?: string
  subtitle?: string
  telephone?: string
  className?: string
}

export default function CtaBand({
  title = "Prêt à concrétiser votre projet d'aménagement ou de rénovation ?",
  subtitle = "Particuliers, professionnels ou collectivités : nos équipes étudient vos besoins et vous délivrent une étude sur-mesure sous 48 h.",
  telephone,
  className,
}: CtaBandProps) {
  return (
    <section
      className={cn(
        'relative isolate overflow-hidden bg-[#345030] text-white py-16 sm:py-24',
        className
      )}
    >
      {/* Background blueprint pattern */}
      <div className="absolute inset-0 -z-10 gic-blueprint opacity-[0.12] pointer-events-none" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1c2419]/90 via-[#345030] to-[#1c2419]/80" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#9cbf8c] mb-4">
          <CheckCircle2 className="h-4 w-4 text-[#9cbf8c]" />
          Étude gratuite & Réponse sous 48h
        </p>

        <h2 className="font-heading font-black uppercase text-2xl sm:text-4xl lg:text-5xl tracking-tight max-w-4xl mx-auto leading-tight text-white text-balance">
          {title}
        </h2>

        <p className="mt-4 text-base sm:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed text-pretty">
          {subtitle}
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/devis"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-xl bg-[#719363] px-8 py-4 text-base font-bold text-white shadow-xl shadow-black/20 transition-all hover:bg-[#9cbf8c] hover:text-[#1c2419] hover:scale-[1.02] active:scale-[0.98]"
          >
            Demander un devis gratuit
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>

          {telephone && (
            <a
              href={`tel:${telephone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-xl border border-white/30 bg-white/10 backdrop-blur-sm px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/20 hover:border-white"
            >
              <PhoneCall className="h-5 w-5 text-[#9cbf8c]" />
              Nous appeler directement
            </a>
          )}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-semibold text-slate-300">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9cbf8c]" />
            Garantie décennale & Responsabilité Civile
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9cbf8c]" />
            Intervention dans toute l&apos;Île-de-France
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9cbf8c]" />
            Suivi de chantier dédié
          </span>
        </div>
      </div>
    </section>
  )
}
