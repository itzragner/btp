import Image from 'next/image'
import { getOrganization } from '@/lib/seo/organization'
import { SOCIAL_ICONS, SOCIAL_LABELS } from '@/components/icons/SocialIcons'

export interface SocialWallImage {
  url: string
  alt: string
}

interface SocialWallProps {
  fallbackImages?: SocialWallImage[]
}

export default async function SocialWall({ fallbackImages = [] }: SocialWallProps) {
  const organization = await getOrganization()
  const socialProfiles = organization.socialLinks.map((link) => ({
    name: SOCIAL_LABELS[link.platform] || 'Réseau social',
    href: link.url,
    Icon: SOCIAL_ICONS[link.platform] || SOCIAL_ICONS.other,
  }))
  const widgetId = process.env.NEXT_PUBLIC_SOCIAL_WALL_WIDGET_ID
  const displayImages = fallbackImages.slice(0, 6)

  return (
    <section className="py-20 bg-slate-50 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-5xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Suivez nos chantiers</span>
          <h2 className="text-3xl font-extrabold text-secondary mt-2 mb-4">GIC sur les réseaux sociaux</h2>
          <p className="text-muted-foreground md:whitespace-nowrap">
            Retrouvez nos réalisations en temps réel et suivez l&apos;avancement de nos chantiers sur Instagram, Facebook et Pinterest.
          </p>
        </div>

        {widgetId ? (
          <div className="mx-auto max-w-4xl rounded-xl overflow-hidden border border-border bg-white">
            <iframe
              src={`https://snapwidget.com/embed/${widgetId}`}
              className="w-full"
              style={{ border: 'none', overflow: 'hidden', minHeight: 480 }}
              title="Flux Instagram GIC BTP"
              loading="lazy"
            />
          </div>
        ) : displayImages.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 max-w-5xl mx-auto">
            {displayImages.map((img, idx) => (
              <div key={idx} className="relative w-44 sm:w-56 md:w-64 aspect-square rounded-xl overflow-hidden bg-muted shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 176px, 256px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border border-dashed border-border rounded-xl bg-white">
            <p className="text-muted-foreground text-sm">
              Notre fil Instagram sera bientôt disponible directement ici.
            </p>
          </div>
        )}

        <div className="flex items-center justify-center gap-6 mt-10">
          {socialProfiles.map(({ name, href, Icon }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary transition-colors"
            >
              <Icon className="h-5 w-5" />
              <span className="hidden sm:inline">{name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
