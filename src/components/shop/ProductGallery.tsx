'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

interface MediaFile {
  url: string
  alt: string
  sizes?: {
    card?: { url?: string | null }
    hero?: { url?: string | null }
  }
}

interface ProductGalleryProps {
  images: MediaFile[]
}

export default function ProductGallery({ images }: ProductGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)

  if (images.length === 0) {
    return (
      <div className="relative aspect-square w-full rounded-xl border border-border bg-slate-800 flex items-center justify-center">
        <span className="text-sm font-bold text-slate-500">[Photo Produit GIC]</span>
      </div>
    )
  }

  const active = images[activeIdx]
  const activeUrl = active.sizes?.hero?.url || active.url

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation()
    setActiveIdx((activeIdx - 1 + images.length) % images.length)
  }

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation()
    setActiveIdx((activeIdx + 1) % images.length)
  }

  return (
    <div className="space-y-4">
      {/* Image principale */}
      <div
        onClick={() => setIsLightboxOpen(true)}
        className="group relative aspect-square w-full rounded-xl overflow-hidden border border-border bg-muted cursor-zoom-in"
      >
        <Image
          src={activeUrl}
          alt={active.alt || 'Photo produit GIC'}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-opacity group-hover:bg-black/10 group-hover:opacity-100">
          <span className="flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-xs font-semibold text-white">
            <ZoomIn className="h-3.5 w-3.5" />
            Zoomer
          </span>
        </div>
      </div>

      {/* Vignettes de sélection */}
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-3">
          {images.map((img, idx) => {
            const thumbUrl = img.sizes?.card?.url || img.url
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Voir l'image ${idx + 1}`}
                aria-current={idx === activeIdx}
                className={`relative aspect-square rounded-lg overflow-hidden border-2 bg-muted transition-colors ${
                  idx === activeIdx ? 'border-primary' : 'border-transparent hover:border-border'
                }`}
              >
                <Image
                  src={thumbUrl}
                  alt={img.alt || 'Photo produit GIC'}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            )
          })}
        </div>
      )}

      {/* Lightbox plein écran */}
      {isLightboxOpen && (
        <div
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 transition-all duration-300"
        >
          <button
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Fermer"
            className="absolute top-6 right-6 text-white hover:text-primary transition-colors focus:outline-none"
          >
            <X className="h-8 w-8" />
          </button>

          {images.length > 1 && (
            <button
              onClick={showPrev}
              aria-label="Image précédente"
              className="absolute left-4 text-white hover:text-primary transition-colors focus:outline-none p-2 bg-black/20 hover:bg-black/40 rounded-full"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
          )}

          <div className="relative max-w-5xl max-h-[80vh] aspect-square w-full" onClick={(e) => e.stopPropagation()}>
            <Image
              src={activeUrl}
              alt={active.alt || 'Photo produit GIC'}
              fill
              sizes="100vw"
              className="object-contain"
            />
            {active.alt && (
              <div className="absolute -bottom-10 left-0 right-0 text-center text-sm text-slate-300">
                {active.alt}
              </div>
            )}
          </div>

          {images.length > 1 && (
            <button
              onClick={showNext}
              aria-label="Image suivante"
              className="absolute right-4 text-white hover:text-primary transition-colors focus:outline-none p-2 bg-black/20 hover:bg-black/40 rounded-full"
            >
              <ChevronRight className="h-8 w-8" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
