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
    <section className="relative py-8 sm:py-10 bg-gradient-to-r from-[#eef3ec] via-[#f7faf5] to-[#eef3ec] border-y border-[#345030]/15 overflow-hidden">
      {/* Subtle blueprint pattern overlay */}
      <div className="absolute inset-0 bg-gic-blueprint opacity-[0.04] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-4">
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <span className="h-px w-8 sm:w-16 bg-[#719363]/30" />
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#345030] text-center">
            Ils nous font confiance pour leurs chantiers
          </p>
          <span className="h-px w-8 sm:w-16 bg-[#719363]/30" />
        </div>
      </div>

      {/* Marquee Banner with side fade masks */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-r from-[#eef3ec] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-l from-[#eef3ec] to-transparent z-10 pointer-events-none" />

        {/* Piste de défilement infini */}
        <div className="flex w-max items-center gap-6 sm:gap-8 animate-marquee py-2">
          {marqueeList.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="relative h-14 sm:h-16 px-6 rounded-xl bg-white/85 backdrop-blur-xs border border-white/90 shadow-xs flex items-center justify-center shrink-0 filter grayscale opacity-80 contrast-90 hover:grayscale-0 hover:opacity-100 hover:contrast-100 hover:shadow-md hover:border-[#719363]/30 transition-all duration-300 transform hover:scale-105"
            >
              {partner.logoUrl ? (
                <div className="relative h-8 w-28 sm:w-32">
                  <Image
                    src={partner.logoUrl}
                    alt={partner.name}
                    fill
                    sizes="140px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <span className="text-sm sm:text-base font-extrabold text-[#3C3C3B]">
                  {partner.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


