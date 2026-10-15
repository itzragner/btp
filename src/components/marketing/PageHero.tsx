import React from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export interface PageHeroProps {
  eyebrow?: string
  title: string
  highlight?: string
  description?: string
  image: string
  imageAlt: string
  imagePosition?: string
  breadcrumbs?: React.ReactNode
  actions?: React.ReactNode
  compact?: boolean
  className?: string
}

export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imageAlt,
  imagePosition = 'center 50%',
  breadcrumbs,
  actions,
  compact = false,
  className,
}: PageHeroProps) {
  return (
    <>
      <section
        className={cn(
          'relative isolate overflow-hidden bg-[#1c2419] text-white flex flex-col justify-start min-h-[480px] sm:min-h-[520px] md:min-h-[550px] lg:min-h-[560px] pt-24 sm:pt-28 md:pt-32 pb-10 sm:pb-14',
          className
        )}
      >
        {/* Photo de fond avec effet Ken Burns */}
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <div className="absolute inset-0 gic-kenburns">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover select-none opacity-40"
              style={{ objectPosition: imagePosition }}
            />
          </div>
        </div>

        {/* Voiles dégradés pour contraste & lisibilité */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#141b12]/95 via-[#1c2419]/85 to-[#1c2419]/50" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#141b12] via-transparent to-[#141b12]/60" />

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {breadcrumbs && (
            <div className="gic-rise mb-3.5 sm:mb-4.5 [animation-delay:50ms]">
              {breadcrumbs}
            </div>
          )}

          <div className="max-w-3xl">
            {eyebrow && (
              <p className="gic-rise inline-flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#9cbf8c] [animation-delay:75ms]">
                <span className="h-px w-8 bg-[#719363]" />
                {eyebrow}
              </p>
            )}

            <h1 className="gic-word-in gic-rise mt-2.5 sm:mt-3.5 font-heading font-black uppercase text-2.5xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] tracking-tight text-white leading-[1.08] [animation-delay:125ms] text-balance">
              {title}{' '}
              {highlight && (
                <span className="block mt-1 sm:mt-2 text-[#9cbf8c] font-extrabold normal-case tracking-normal">
                  {highlight}
                </span>
              )}
            </h1>

            {description && (
              <p className="gic-rise mt-4 sm:mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200 [animation-delay:175ms] text-pretty">
                {description}
              </p>
            )}

            {actions && (
              <div className="gic-rise mt-6 sm:mt-8 flex flex-wrap gap-4 [animation-delay:225ms]">
                {actions}
              </div>
            )}
          </div>
        </div>
      </section>
      {/* Ligne de séparation verte GIC */}
      <div className="h-[6px] w-full bg-[#719363] relative z-10 shadow-sm" />
    </>
  )
}
