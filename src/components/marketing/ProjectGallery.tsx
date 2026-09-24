'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface MediaFile {
  url: string
  alt: string
  sizes?: {
    card?: {
      url?: string | null
    }
    hero?: {
      url?: string | null
    }
  }
}

interface ProjectGalleryProps {
  gallery: MediaFile[]
  fallbackImages?: string[]
}

export default function ProjectGallery({ gallery, fallbackImages = [] }: ProjectGalleryProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

  const images: MediaFile[] = gallery.length > 0 
    ? gallery 
    : fallbackImages.map(url => ({ url, alt: 'Photo du chantier GIC' }))

  const openLightbox = (idx: number) => setActiveIdx(idx)
  const closeLightbox = () => setActiveIdx(null)

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (activeIdx === null) return
    setActiveIdx((activeIdx - 1 + images.length) % images.length)
  }

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (activeIdx === null) return
    setActiveIdx((activeIdx + 1) % images.length)
  }

  return (
    <div className="space-y-6">
      {/* Main Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((img, idx) => {
          const thumbUrl = img.sizes?.card?.url || img.url
          return (
            <div
              key={idx}
              onClick={() => openLightbox(idx)}
              className="relative aspect-video rounded-lg overflow-hidden border border-border bg-muted cursor-pointer group transition-all duration-300 hover:shadow-md"
            >
              {img.url ? (
                <Image
                  src={thumbUrl}
                  alt={img.alt || 'Chantier GIC'}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 bg-slate-800 flex items-center justify-center text-slate-500 font-bold text-sm">
                  [Photo du chantier GIC]
                </div>
              )}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs font-semibold uppercase tracking-wider bg-black/40 px-3 py-1.5 rounded-full">Zoomer</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Lightbox Modal */}
      {activeIdx !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 transition-all duration-300"
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-primary transition-colors focus:outline-none"
          >
            <X className="h-8 w-8" />
          </button>

          <button
            onClick={showPrev}
            className="absolute left-4 text-white hover:text-primary transition-colors focus:outline-none p-2 bg-black/20 hover:bg-black/40 rounded-full"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>

          <div className="relative max-w-5xl max-h-[80vh] aspect-video w-full" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[activeIdx].sizes?.hero?.url || images[activeIdx].url}
              alt={images[activeIdx].alt || 'Agrandissement chantier'}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-contain"
            />
            {images[activeIdx].alt && (
              <div className="absolute bottom-[-40px] left-0 right-0 text-center text-sm text-slate-300">
                {images[activeIdx].alt}
              </div>
            )}
          </div>

          <button
            onClick={showNext}
            className="absolute right-4 text-white hover:text-primary transition-colors focus:outline-none p-2 bg-black/20 hover:bg-black/40 rounded-full"
          >
            <ChevronRight className="h-8 w-8" />
          </button>
        </div>
      )}
    </div>
  )
}
