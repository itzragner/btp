'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin } from 'lucide-react'
import Reveal from './Reveal'
import { cn } from '@/lib/utils'
import { formatOratoricalText } from '@/lib/typography'

interface Realisation {
  id: string | number
  title: string
  slug: string
  pole: string
  summary: string
  location: string
  year: number
  client: string
  imageUrl?: string
  gallery?: Array<{
    url: string
    alt: string
    sizes?: {
      card?: {
        url: string
      }
    }
  }>
}

interface RealisationsClientProps {
  initialRealisations: Realisation[]
  fallbackRealisations: Realisation[]
}

export default function RealisationsClient({
  initialRealisations,
  fallbackRealisations,
}: RealisationsClientProps) {
  const [filter, setFilter] = useState<'all' | 'renovation' | 'vrd'>('all')

  const realisations = initialRealisations.length > 0 ? initialRealisations : fallbackRealisations

  const filteredRealisations = realisations.filter((item) => {
    if (filter === 'all') return true
    return item.pole === filter
  })

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap justify-center gap-3 mb-12 sm:mb-16">
        {[
          { key: 'all', label: 'Toutes les réalisations' },
          { key: 'renovation', label: 'Rénovation Intérieure' },
          { key: 'vrd', label: 'VRD & Aménagements Extérieurs' },
        ].map((tab) => {
          const isActive = filter === tab.key
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key as any)}
              className={cn(
                'px-6 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 border shadow-sm',
                isActive
                  ? 'bg-[#345030] text-white border-[#345030] shadow-md scale-[1.02]'
                  : 'bg-white text-[#3C3C3B] border-slate-200 hover:border-[#719363] hover:text-[#345030]'
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Grid */}
      {filteredRealisations.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-slate-200 rounded-2xl bg-slate-50">
          <p className="text-slate-500 font-medium">Aucun projet disponible dans cette catégorie pour le moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRealisations.map((project, idx) => {
            const url = `/realisations/${project.slug}`
            const mainImage = project.gallery?.[0]?.sizes?.card?.url || project.gallery?.[0]?.url || project.imageUrl
            const imgAlt = project.gallery?.[0]?.alt || project.title

            return (
              <Reveal key={project.id} delay={idx * 100}>
                <div className="group relative flex flex-col bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 h-full">
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    {mainImage ? (
                      <Image
                        src={mainImage}
                        alt={imgAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-sm">
                        [Photo Réalisation GIC]
                      </div>
                    )}
                    <span className="absolute top-4 left-4 z-10 text-[11px] font-bold uppercase tracking-wider text-white bg-[#345030]/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      {project.pole === 'renovation' ? 'Rénovation' : 'VRD & Extérieur'}
                    </span>
                  </div>

                  <div className="flex-grow p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold font-heading text-[#3C3C3B] mt-1 mb-2 line-clamp-2 group-hover:text-[#345030] transition-colors">
                        {formatOratoricalText(project.title)}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed mb-4">
                        {formatOratoricalText(project.summary)}
                      </p>
                    </div>

                    <div className="border-t border-slate-100 pt-4 flex items-center justify-between text-xs text-slate-500">
                      <span className="flex items-center gap-1 font-medium text-slate-600">
                        <MapPin className="h-3.5 w-3.5 text-[#719363]" /> {project.location}
                      </span>
                      <span className="font-bold text-[#3C3C3B]">{project.year}</span>
                    </div>
                  </div>

                  <Link href={url} className="absolute inset-0 z-20 opacity-0" aria-label={project.title} />
                </div>
              </Reveal>
            )
          })}
        </div>
      )}
    </div>
  )
}
