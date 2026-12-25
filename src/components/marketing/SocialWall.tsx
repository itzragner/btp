import Image from 'next/image'
import { getOrganization } from '@/lib/seo/organization'
import { SOCIAL_ICONS, SOCIAL_LABELS } from '@/components/icons/SocialIcons'
import type { SocialPlatform } from '@/lib/seo/organization'
import { ArrowUpRight } from 'lucide-react'

export interface SocialWallImage {
  url: string
  alt: string
}

interface SocialWallProps {
  fallbackImages?: SocialWallImage[]
}

/** « https://www.youtube.com/@compte » ou « .../compte/ » → « @compte ». */
function handleFromUrl(url: string): string {
  const last = url.split('?')[0].split('/').filter(Boolean).pop() ?? ''
  return last ? `@${last.replace(/^@/, '')}` : ''
}

export default async function SocialWall({ fallbackImages = [] }: SocialWallProps) {
  const organization = await getOrganization()

  // Présentation par défaut des réseaux connus ; les liens eux-mêmes (plateformes, URLs, ordre)
  // viennent de /admin → Coordonnées de l'entreprise → Réseaux sociaux.
  const CHANNEL_PRESETS: Partial<Record<SocialPlatform, { description: string; image: string; alt: string }>> = {
    instagram: {
      description: 'Reels, stories et coulisses des chantiers',
      image: '/images/renovation-interieure.jpg',
      alt: "Rénovation d'intérieur GIC Constructions",
    },
    facebook: {
      description: 'Actualités, livraisons et avis clients',
      image: '/images/amenagement-exterieur-vrd.jpg',
      alt: 'Aménagement extérieur et VRD GIC',
    },
    youtube: {
      description: 'Vidéos de nos chantiers et réalisations',
      image: '/images/amenagement-exterieur-vrd.jpg',
      alt: 'Vidéos de chantiers',
    },
    pinterest: {
      description: 'Inspirations, matériaux et moodboards',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop',
      alt: 'Inspirations architecturales et tendances',
    },
  }

  const channels = organization.socialLinks.map((link, i) => {
    const preset = CHANNEL_PRESETS[link.platform]
    const name = SOCIAL_LABELS[link.platform] || 'Réseau social'
    return {
      name,
      handle: handleFromUrl(link.url),
      description: preset?.description ?? `Suivez ${organization.brandName} sur ${name}`,
      href: link.url,
      Icon: SOCIAL_ICONS[link.platform] || SOCIAL_ICONS.other,
      image: fallbackImages[i]?.url || preset?.image || '/images/ile-de-france-paris.jpg',
      alt: fallbackImages[i]?.alt || preset?.alt || `${organization.brandName} sur ${name}`,
    }
  })

  const widgetId = process.env.NEXT_PUBLIC_SOCIAL_WALL_WIDGET_ID

  return (
    <section className="relative py-14 sm:py-18 bg-gradient-to-b from-[#1c2419] via-[#161d13] to-[#12170f] text-white border-t border-[#719363]/25 overflow-hidden">
      {/* Subtle blueprint pattern overlay */}
      <div className="absolute inset-0 bg-gic-blueprint opacity-[0.05] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#9cbf8c] text-[11px] font-bold uppercase tracking-[0.2em] mb-3 backdrop-blur-xs">
            Réseaux Sociaux
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-1 mb-3 text-balance">
            GIC sur les réseaux sociaux
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-pretty">
            Retrouvez nos réalisations en temps réel et suivez l&apos;avancement de nos chantiers.
          </p>
        </div>

        {widgetId ? (
          <div className="mx-auto max-w-4xl rounded-2xl overflow-hidden border border-white/20 bg-black/40 backdrop-blur-md shadow-2xl">
            <iframe
              src={`https://snapwidget.com/embed/${widgetId}`}
              className="w-full"
              style={{ border: 'none', overflow: 'hidden', minHeight: 480 }}
              title={`Flux Instagram ${organization.brandName}`}
              loading="lazy"
            />
          </div>
        ) : (
          /* 3 Clean Immersive Channel Cards */
          <div className={`grid grid-cols-1 gap-6 mx-auto ${channels.length === 2 ? 'md:grid-cols-2 max-w-3xl' : 'md:grid-cols-3 max-w-5xl'}`}>
            {channels.map(({ name, handle, description, href, Icon, image, alt }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col rounded-2xl overflow-hidden bg-white/5 border border-white/15 hover:border-[#9cbf8c]/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Photo frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/30">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141b12]/90 via-transparent to-black/20" />

                  {/* Top-right badge */}
                  <div className="absolute top-3.5 right-3.5 p-2 rounded-xl bg-black/40 backdrop-blur-md border border-white/15 text-white group-hover:text-[#9cbf8c] transition-colors">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                {/* Bottom info */}
                <div className="p-5 flex items-center justify-between gap-3 bg-white/[0.03]">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-base group-hover:text-[#9cbf8c] transition-colors">
                        {name}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">
                        {handle}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                      {description}
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-white/10 group-hover:bg-[#345030] text-slate-300 group-hover:text-white transition-all shrink-0">
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
