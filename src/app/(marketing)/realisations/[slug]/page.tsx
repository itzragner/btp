import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import ProjectGallery from '@/components/marketing/ProjectGallery'
import ShareButtons from '@/components/marketing/ShareButtons'
import { renderLexical } from '@/lib/render-lexical'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ArrowLeft, MapPin, Calendar, User, Hammer } from 'lucide-react'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import type { Metadata } from 'next'
import type { Realisation, Media } from '@/payload-types'

export const revalidate = 60

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

// Fallback realisations if DB is empty
const fallbackRealisationsList = [
  {
    id: 'fallback-1',
    title: 'Rénovation complète appartement Haussmannien',
    slug: 'renovation-appartement-haussmannien',
    pole: 'renovation',
    summary: 'Remise à neuf complète d\'un appartement de 90m² avec conservation des moulures et optimisation énergétique.',
    location: 'Paris 8e',
    year: 2024,
    client: 'Particulier',
    imageUrl: '/images/placeholders/renovation_haussmannien.png',
    descriptionRichText: {
      root: {
        type: 'root',
        children: [
          {
            type: 'paragraph',
            children: [{ type: 'text', text: 'Ce projet consistait à rénover entièrement un appartement de type Haussmannien de 90m² situé dans le 8ème arrondissement de Paris. Notre client souhaitait moderniser l\'habitat tout en préservant le charme de l\'ancien (parquet point de Hongrie, moulures, cheminées).' }]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Prestations réalisées' }]
          },
          {
            type: 'list',
            tag: 'ul',
            children: [
              { type: 'listitem', children: [{ type: 'text', text: 'Dépose des anciennes cloisons pour ouvrir la cuisine sur le double séjour.' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Restauration complète du parquet point de Hongrie (ponçage, vitrification).' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Remise aux normes complète de l\'électricité et de la plomberie.' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Isolation thermique par l\'intérieur (murs donnant sur cour) et faux plafonds acoustiques.' }] }
            ]
          }
        ]
      }
    }
  },
  {
    id: 'fallback-2',
    title: 'Aménagement de cour extérieure & pavage',
    slug: 'amenagement-cour-exterieure-pavage',
    pole: 'vrd',
    summary: 'Création d\'une allée carrossable en béton désactivé et pose de pavés rustiques pour une entrée de villa.',
    location: 'Meudon (92)',
    year: 2023,
    client: 'Particulier',
    imageUrl: '/images/placeholders/vrd_pavage_cour.png',
    descriptionRichText: {
      root: {
        type: 'root',
        children: [
          {
            type: 'paragraph',
            children: [{ type: 'text', text: 'Pour ce chantier d\'aménagement extérieur à Meudon, l\'objectif était de redessiner l\'accès principal d\'une propriété privée. Nous avons combiné un pavage robuste pour les bordures et un béton désactivé de ton pierre pour l\'allée principale.' }]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Prestations réalisées' }]
          },
          {
            type: 'list',
            tag: 'ul',
            children: [
              { type: 'listitem', children: [{ type: 'text', text: 'Décaissement de sol sur 30cm et pose de géotextile de protection.' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Coulage de dalle béton désactivé sur 120m².' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Pose sur lit de sable de pavés rustiques pour délimiter les allées.' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Raccordement des caniveaux d\'évacuation au réseau pluvial.' }] }
            ]
          }
        ]
      }
    }
  },
  {
    id: 'fallback-3',
    title: 'Rénovation de bureaux d\'entreprise',
    slug: 'renovation-bureaux-entreprise',
    pole: 'renovation',
    summary: 'Cloisonnement acoustique, peinture aux normes RSE et pose de sols souples pour un espace coworking.',
    location: 'Boulogne-Billancourt (92)',
    year: 2024,
    client: 'Professionnel',
    imageUrl: '/images/placeholders/renovation_bureaux.png',
    descriptionRichText: {
      root: {
        type: 'root',
        children: [
          {
            type: 'paragraph',
            children: [{ type: 'text', text: 'Nous avons accompagné cette entreprise dans le réaménagement complet de ses bureaux pour accueillir 40 collaborateurs en espace coworking flexible.' }]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Prestations réalisées' }]
          },
          {
            type: 'list',
            tag: 'ul',
            children: [
              { type: 'listitem', children: [{ type: 'text', text: 'Installation de cloisons acoustiques amovibles pour les cabines d\'appel.' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Peinture murale dépolluante et sans COV.' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Pose de dalles de moquette acoustique grand trafic.' }] }
            ]
          }
        ]
      }
    }
  }
]

/** Réalisation Payload avec sa galerie peuplée (comportement par défaut de `payload.find`). */
type PopulatedRealisation = Omit<Realisation, 'gallery'> & { gallery: Media[] }
type FallbackRealisationItem = (typeof fallbackRealisationsList)[number]
type DisplayRealisation = PopulatedRealisation | FallbackRealisationItem

async function getProject(slug: string): Promise<DisplayRealisation | null> {
  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'realisations',
      where: { slug: { equals: slug } },
      limit: 1,
    })
    if (res.docs.length > 0) return res.docs[0] as unknown as PopulatedRealisation
  } catch (error) {
    console.warn('Payload fetch error:', error)
  }

  // Return fallback if slug matches
  return fallbackRealisationsList.find((item) => item.slug === slug) || null
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) {
    return {
      title: 'Chantier non trouvé | GIC',
    }
  }

  return {
    title: `${project.title} - Chantier GIC ${project.location}`,
    description: project.summary,
  }
}

export default async function RealisationDetailPage({ params }: PageProps) {
  const { slug } = await params
  const project = await getProject(slug)

  if (!project) {
    notFound()
  }

  const gallery = ('gallery' in project ? project.gallery : []).filter(
    (img): img is Media & { url: string } => !!img.url,
  )
  const imageUrl = 'imageUrl' in project ? project.imageUrl : undefined
  const richTextContent = 'content' in project ? project.content : project.descriptionRichText

  // Fetch other projects for internal linking
  let otherProjects: PopulatedRealisation[] = []
  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'realisations',
      limit: 3,
      where: { slug: { not_equals: slug } },
    })
    otherProjects = res.docs as unknown as PopulatedRealisation[]
  } catch {
    // ignore : on retombe sur les projets de démonstration ci-dessous
  }

  const displayOther: DisplayRealisation[] = otherProjects.length > 0
    ? otherProjects
    : fallbackRealisationsList.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <article className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        <Breadcrumbs
          items={[
            { label: 'Réalisations', href: '/realisations' },
            { label: project.title },
          ]}
        />

        {/* Back Link */}
        <Link href="/realisations" className="inline-flex items-center text-sm font-semibold text-primary hover:underline mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour aux réalisations
        </Link>

        {/* Project Title & Badges */}
        <div className="border-b border-border pb-8 mb-8">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary border border-primary/20 uppercase">
            {project.pole === 'renovation' ? 'Pôle Rénovation Intérieure' : 'Pôle Aménagements Extérieurs / VRD'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-secondary mt-4 tracking-tight leading-tight">
            {project.title}
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-muted-foreground">
            {project.summary}
          </p>
          <div className="mt-6">
            <ShareButtons
              path={`/realisations/${project.slug}`}
              title={project.title}
              imageUrl={gallery[0]?.url || imageUrl}
            />
          </div>
        </div>

        {/* Metadata Sheet */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50 border border-border rounded-xl p-6 mb-12">
          <div className="flex items-center space-x-3">
            <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Localisation</p>
              <p className="text-sm font-bold text-secondary">{project.location}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Calendar className="h-5 w-5 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Année</p>
              <p className="text-sm font-bold text-secondary">{project.year}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <User className="h-5 w-5 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Client</p>
              <p className="text-sm font-bold text-secondary">{project.client}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Hammer className="h-5 w-5 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Activité</p>
              <p className="text-sm font-bold text-secondary capitalize">{project.pole === 'renovation' ? 'Intérieur' : 'Extérieur / VRD'}</p>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-secondary mb-4">Galerie Photos du chantier</h2>
          <ProjectGallery gallery={gallery} fallbackImages={imageUrl ? [imageUrl] : []} />
        </div>

        {/* Detail Description */}
        <div className="prose prose-slate max-w-none mb-16 border-t border-border pt-8">
          <h2 className="text-2xl font-bold text-secondary mb-4">Détails de l&apos;intervention</h2>
          {renderLexical(richTextContent)}
        </div>

        {/* CTA Banner */}
        <div className="bg-primary text-white rounded-2xl p-8 text-center mb-16 flex flex-col items-center">
          <h3 className="text-xl sm:text-2xl font-extrabold mb-3">Un projet similaire ?</h3>
          <p className="text-white/90 max-w-md text-sm sm:text-base mb-6">
            Prenez contact avec notre conseiller technique pour réaliser une étude gratuite et estimer votre chantier.
          </p>
          <Link
            href={`/devis?pole=${project.pole}&ref=${project.slug}`}
            className={cn(
              buttonVariants({ size: 'lg' }),
              "font-bold bg-white text-primary hover:bg-slate-100 transition-all duration-300 text-center flex items-center justify-center shadow-md px-6"
            )}
          >
            Faire mon devis
          </Link>
        </div>

        {/* Internal Linking / Other Projects */}
        <div className="border-t border-border pt-12">
          <h3 className="text-xl font-bold text-secondary mb-8">Autres réalisations à découvrir</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayOther.map((other) => (
              <div key={other.id} className="group relative flex flex-col bg-card border border-border rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300">
                <span className="text-xs font-semibold text-primary uppercase">
                  {other.pole === 'renovation' ? 'Intérieur' : 'Extérieur / VRD'}
                </span>
                <h4 className="font-bold text-secondary mt-1 mb-2 line-clamp-1 group-hover:text-primary transition-colors">
                  {other.title}
                </h4>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-4">
                  {other.summary}
                </p>
                <div className="mt-auto text-xs text-muted-foreground flex items-center">
                  <MapPin className="h-3 w-3 mr-1" /> {other.location}
                </div>
                <Link href={`/realisations/${other.slug}`} className="absolute inset-0 opacity-0 z-10" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </article>
  )
}
