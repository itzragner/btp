'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowDown } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Hero « Titre-fenêtre inversé » : la photo occupe tout le hero et un très grand mot
 * en blanc change en même temps qu'elle.
 *
 * Un visuel par domaine d'expertise. Pour remplacer par des photos de chantiers GIC :
 * déposer les fichiers dans /public/images/hero/ et remplacer `src`.
 * `word` = le grand mot affiché sur la photo (court de préférence : 10 lettres max).
 */
const SLIDES = [
  {
    key: 'construction',
    word: 'Construire',
    label: 'Construction',
    title: 'Bâtiments contemporains',
    src: 'https://images.unsplash.com/photo-1614595737683-1740e41bfaac?w=2400&auto=format&fit=crop',
    alt: 'Bâtiment contemporain en béton blanc aux lignes épurées',
    position: 'center 40%',
  },
  {
    key: 'renovation',
    word: 'Rénover',
    label: 'Rénovation',
    title: 'Intérieurs repensés',
    src: '/images/renovation-interieure.jpg',
    alt: 'Intérieur rénové contemporain avec escalier bois et espace ouvert lumineux',
    position: 'center 50%',
  },
  {
    key: 'amenagement',
    word: 'Aménager',
    label: 'Aménagement',
    title: 'Espaces de vie',
    src: '/images/amenagement-exterieur-vrd.jpg',
    alt: 'Aménagement extérieur contemporain avec rampe pavée et murets en béton architectonique',
    position: 'center 50%',
  },
  {
    key: 'travaux-publics',
    word: 'Relier',
    label: 'Travaux publics',
    title: 'Routes & infrastructures',
    src: 'https://images.unsplash.com/photo-1465447142348-e9952c393450?w=2400&auto=format&fit=crop',
    alt: 'Vue aérienne d’un échangeur routier moderne',
    position: 'center 50%',
  },
  {
    key: 'vrd',
    word: 'Terrasser',
    label: 'VRD & terrassement',
    title: 'Maîtrise du terrain',
    src: 'https://images.unsplash.com/photo-1534097575056-ddba81f714c8?w=2400&auto=format&fit=crop',
    alt: 'Vue aérienne d’un chantier de terrassement avec pelle mécanique',
    position: 'center 50%',
  },
] as const

const SLIDE_DURATION_MS = 3500
const pad = (n: number) => String(n + 1).padStart(2, '0')

export default function HeroShowcase() {
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const activeRef = useRef(0)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const goTo = useCallback((i: number) => {
    if (i === activeRef.current) return
    setPrev(activeRef.current)
    activeRef.current = i
    setActive(i)
  }, [])

  // Avance automatique continue (ne s'arrête pas au survol)
  useEffect(() => {
    if (reducedMotion) return
    const t = window.setTimeout(() => goTo((activeRef.current + 1) % SLIDES.length), SLIDE_DURATION_MS)
    return () => window.clearTimeout(t)
  }, [active, reducedMotion, goTo])

  const current = SLIDES[active]

  return (
    <section
      aria-roledescription="carrousel"
      aria-label="Domaines d’expertise GIC"
      className="relative isolate overflow-hidden bg-[#1c2419] text-white min-h-[580px] h-[100svh] max-h-[880px] flex flex-col pt-20 md:pt-24"
    >
      {/* Photos plein cadre en fondu, avec un léger recadrage à l'arrivée */}
      <div className="absolute inset-0 -z-20">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.key}
            aria-hidden={i !== active}
            className={cn(
              'absolute inset-0 transition-opacity duration-[600ms] ease-[cubic-bezier(.4,0,.2,1)]',
              i === active ? 'opacity-100' : 'opacity-0'
            )}
          >
            <div className={cn('absolute inset-0', i === active && 'gic-settle')}>
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover select-none"
                style={{ objectPosition: slide.position }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Voiles : la photo reste visible, le texte reste lisible */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#141b12]/80 via-[#141b12]/35 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#141b12]/95 via-[#141b12]/20 to-[#141b12]/50" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
        <div className="flex flex-1 flex-col justify-center py-4 sm:py-6">
          <h1 className="sr-only">GIC — Construire, rénover et aménager les espaces de demain</h1>

          <p className="gic-rise inline-flex items-center gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-white/85">
            <span className="h-px w-10 bg-[#9cbf8c]" />
            GIC · Bâtiment · Travaux publics
            <span className="hidden sm:inline">· Île-de-France</span>
          </p>

          {/* Le grand mot, qui change avec la photo */}
          <div
            aria-hidden="true"
            className="relative mt-2 sm:mt-3 h-[1.08em] overflow-hidden font-heading font-black uppercase leading-[1.08] tracking-[-0.035em] text-[3.1rem] sm:text-[6rem] lg:text-[8.5rem] xl:text-[10rem]"
          >
            {prev !== null && prev !== active && !reducedMotion && (
              <span key={`out-${prev}-${active}`} className="gic-word-out absolute left-0 top-0 whitespace-nowrap">
                {SLIDES[prev].word}
              </span>
            )}
            <span
              key={`in-${active}`}
              className={cn('absolute left-0 top-0 whitespace-nowrap drop-shadow-[0_8px_40px_rgba(0,0,0,0.35)]', !reducedMotion && 'gic-word-in')}
            >
              {current.word}
            </span>
          </div>

          <p className="gic-rise mt-1 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#9cbf8c] [animation-delay:100ms]">
            les espaces de demain.
          </p>

          <div className="mt-4 sm:mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <p className="gic-rise max-w-xl text-base sm:text-lg leading-relaxed text-white/85 [animation-delay:160ms]">
                De l&apos;étude à la livraison, GIC conduit des projets complets et exigeants
                pour les particuliers, les entreprises et les collectivités.
              </p>
              <div className="gic-rise mt-5 sm:mt-6 flex flex-col gap-3 sm:flex-row sm:gap-4 [animation-delay:220ms]">
                <Link
                  href="/devis"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#719363] px-8 py-4 text-base font-bold text-white shadow-lg shadow-black/30 transition-all hover:bg-[#345030] hover:scale-[1.02] active:scale-[0.98]"
                >
                  Estimer mon projet
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/realisations"
                  className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/15"
                >
                  Découvrir nos réalisations
                </Link>
              </div>
            </div>

            {/* Légende du visuel en cours */}
            <p
              key={current.key}
              aria-live="polite"
              className="gic-rise hidden lg:block text-right text-xs font-semibold uppercase tracking-[0.22em] text-white/80"
            >
              <span className="text-[#9cbf8c]">{pad(active)}</span> — {current.label}
              <span className="mt-1 block text-sm normal-case tracking-normal font-medium text-white/65">{current.title}</span>
            </p>
          </div>
        </div>

        {/* Navigation par domaine avec barre de progression */}
        <div className="gic-rise pb-6 sm:pb-8 [animation-delay:280ms]">
          <div className="grid grid-cols-5 gap-2 sm:gap-4">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.key}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Afficher : ${slide.label}`}
                aria-current={i === active}
                className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9cbf8c] rounded cursor-pointer"
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/20">
                  <span
                    key={i === active ? `on-${active}` : 'off'}
                    className={cn(
                      'absolute inset-y-0 left-0 w-full origin-left rounded-full bg-[#9cbf8c]',
                      i === active ? (reducedMotion ? 'scale-x-100' : 'gic-progress') : 'scale-x-0'
                    )}
                    style={
                      i === active && !reducedMotion
                        ? { animationDuration: `${SLIDE_DURATION_MS}ms` }
                        : undefined
                    }
                  />
                </span>
                <span
                  className={cn(
                    'mt-3 hidden sm:flex items-baseline gap-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors',
                    i === active ? 'text-white' : 'text-white/55 group-hover:text-white/85'
                  )}
                >
                  <span className="text-[#9cbf8c]">{pad(i)}</span>
                  <span className="truncate">{slide.label}</span>
                </span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-white sm:hidden">
            <span className="text-[#9cbf8c]">{pad(active)}</span> {current.label}
          </p>
        </div>
      </div>

      {/* Indicateur de défilement */}
      <a
        href="#expertise"
        aria-label="Faire défiler vers la suite"
        className="absolute bottom-8 right-6 hidden 2xl:flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white/80 transition hover:border-white hover:text-white"
      >
        <ArrowDown className="h-4 w-4 gic-bob" />
      </a>
    </section>
  )
}
