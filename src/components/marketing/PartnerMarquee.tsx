'use client'

import Image from 'next/image'

export interface DisplayPartner {
  name: string
  logoUrl?: string | null
}

interface PartnerMarqueeProps {
  partners: DisplayPartner[]
}

export default function PartnerMarquee({ partners }: PartnerMarqueeProps) {
  const validPartners = partners.filter((p) => Boolean(p.logoUrl))

  if (validPartners.length === 0) return null

  // Tripler la liste pour assurer une boucle défilante parfaitement continue sans saut
  const marqueeList = [...validPartners, ...validPartners, ...validPartners]

  return (
    <div className="w-full">
      {/* Title outside of the marquee banner */}
      <div className="pt-10 pb-10 sm:pb-12 text-center bg-background">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#345030]">
          Ils nous font confiance pour leurs chantiers
        </p>
      </div>

      {/* Marquee Banner */}
      <section className="bg-[#F4F6F3] border-t border-border py-8 overflow-hidden relative">

      {/* Masques en dégradé sur les bords gauche & droit pour un fondu élégant */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-r from-[#F4F6F3] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-l from-[#F4F6F3] to-transparent z-10 pointer-events-none" />

        {/* Piste de défilement infini */}
        <div className="flex w-max items-center gap-12 sm:gap-20 animate-marquee">
          {marqueeList.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="relative h-12 w-36 sm:w-44 flex items-center justify-center shrink-0 filter grayscale opacity-75 contrast-90 hover:grayscale-0 hover:opacity-100 hover:contrast-100 transition-all duration-300 transform hover:scale-105"
            >
              {partner.logoUrl ? (
                <Image
                  src={partner.logoUrl}
                  alt={partner.name}
                  fill
                  sizes="180px"
                  className="object-contain"
                />
              ) : (
                <span className="text-base font-extrabold text-[#3C3C3B]">
                  {partner.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
)
}

