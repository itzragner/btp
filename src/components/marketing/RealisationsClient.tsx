'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin } from 'lucide-react'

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
      {/* Filters */}
      <div className="flex justify-center space-x-4 mb-12">
        <button
          onClick={() => setFilter('all')}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-all border ${
            filter === 'all'
              ? 'bg-primary text-white border-primary shadow-sm'
              : 'bg-card text-muted-foreground border-border hover:bg-muted hover:text-foreground'
          }`}
        >
          Tous les projets
        </button>
        <button
          onClick={() => setFilter('renovation')}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-all border ${
            filter === 'renovation'
              ? 'bg-primary text-white border-primary shadow-sm'
              : 'bg-card text-muted-foreground border-border hover:bg-muted hover:text-foreground'
          }`}
        >
          Rénovation Intérieure
        </button>
        <button
          onClick={() => setFilter('vrd')}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-all border ${
            filter === 'vrd'
              ? 'bg-primary text-white border-primary shadow-sm'
              : 'bg-card text-muted-foreground border-border hover:bg-muted hover:text-foreground'
          }`}
        >
          VRD & Extérieur
        </button>
      </div>

      {/* Grid */}
      {filteredRealisations.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-border rounded-xl">
          <p className="text-muted-foreground">Aucun projet trouvé pour cette catégorie.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRealisations.map((project) => {
            const url = `/realisations/${project.slug}`
            const mainImage = project.gallery?.[0]?.sizes?.card?.url || project.gallery?.[0]?.url || project.imageUrl
            const imgAlt = project.gallery?.[0]?.alt || project.title

            return (
              <div
                key={project.id}
                className="group relative flex flex-col bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="relative aspect-video bg-muted overflow-hidden">
                  {!mainImage ? (
                    <div className="absolute inset-0 bg-slate-800 flex items-center justify-center text-slate-500 font-bold text-sm">
                      [Photo Réalisation GIC]
                    </div>
                  ) : (
                    <Image
                      src={mainImage}
                      alt={imgAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="flex-grow p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-primary uppercase">
                      {project.pole === 'renovation' ? 'Rénovation' : 'VRD & Extérieurs'}
                    </span>
                    <h3 className="text-lg font-bold text-secondary mt-2 mb-3 line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {project.summary}
                    </p>
                  </div>
                  <div className="border-t border-border pt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center">
                      <MapPin className="mr-1 h-3.5 w-3.5" /> {project.location}
                    </span>
                    <span className="font-semibold">{project.year}</span>
                  </div>
                </div>
                <Link href={url} className="absolute inset-0 opacity-0 z-10" />
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
