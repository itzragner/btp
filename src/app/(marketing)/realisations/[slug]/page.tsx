import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import ProjectGallery from '@/components/marketing/ProjectGallery'
import ShareButtons from '@/components/marketing/ShareButtons'
import CtaBand from '@/components/marketing/CtaBand'
import Reveal from '@/components/marketing/Reveal'
import { renderLexical } from '@/lib/render-lexical'
import { ArrowLeft, MapPin, Calendar, User, Hammer, CheckCircle2 } from 'lucide-react'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { getOrganization } from '@/lib/seo/organization'
import { VISUALS } from '@/lib/visuals'
import type { Metadata } from 'next'
import type { Realisation, Media } from '@/payload-types'

export const revalidate = 60

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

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
    imageUrl: VISUALS.renovation.intro.src,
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
    imageUrl: VISUALS.vrd.intro.src,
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
    imageUrl: VISUALS.renovation.hero.src,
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
  return fallbackRealisationsList.find((item) => item.slug === slug) || null
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return { title: 'Chantier non trouvé | GIC' }

  return {
    title: `${project.title} — Chantier GIC ${project.location}`,
    description: project.summary,
  }
}

export default async function RealisationDetailPage({ params }: PageProps) {
  const { slug } = await params
  const project = await getProject(slug)
  const organization = await getOrganization()

  if (!project) {
    notFound()
  }

  const gallery = ('gallery' in project ? project.gallery : []).filter(
    (img): img is Media & { url: string } => !!img.url,
  )
  const mainImageUrl = 'imageUrl' in project ? project.imageUrl : (gallery[0]?.url || VISUALS.realisations.hero.src)
  const richTextContent = 'content' in project ? project.content : project.descriptionRichText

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
    // fallback below
  }

  const displayOther: DisplayRealisation[] = otherProjects.length > 0
    ? otherProjects
    : fallbackRealisationsList.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <article className="flex flex-col w-full bg-white text-[#3C3C3B]">
      {/* 1. Header Hero Banner */}
      <section className="relative isolate overflow-hidden bg-[#1c2419] text-white flex flex-col justify-start min-h-[460px] sm:min-h-[500px] md:min-h-[540px] pt-24 sm:pt-28 md:pt-32 pb-10 sm:pb-14">
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <Image
            src={mainImageUrl}
            alt={project.title}
            fill
            priority
            className="object-cover opacity-35 select-none"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#141b12] via-[#1c2419]/80 to-[#1c2419]/60" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: 'Réalisations', href: '/realisations' },
                { label: project.title },
              ]}
            />
          </div>

          <Link
            href="/realisations"
            className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#9cbf8c] hover:underline mb-6"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour à la liste des chantiers
          </Link>

          <div className="max-w-4xl">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#345030] text-[#9cbf8c] mb-4 border border-[#719363]/40">
              {project.pole === 'renovation' ? 'Pôle Rénovation Intérieure' : 'Pôle VRD & Extérieurs'}
            </span>

            <h1 className="gic-word-in font-heading font-black uppercase text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
              {project.title}
            </h1>

            <p className="mt-4 text-base sm:text-xl text-slate-200 leading-relaxed font-normal">
              {project.summary}
            </p>

            <div className="mt-6">
              <ShareButtons
                path={`/realisations/${project.slug}`}
                title={project.title}
                imageUrl={mainImageUrl}
              />
            </div>
          </div>
        </div>
      </section>
      {/* Ligne de séparation verte GIC */}
      <div className="h-[6px] w-full bg-[#719363] relative z-10 shadow-sm" />

      {/* 2. Content Body & Sticky Specs Sidebar */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Main Column: Rich Text & Gallery */}
            <div className="lg:col-span-8 space-y-12">
              {/* Photo Gallery Lightbox */}
              <div>
                <h2 className="text-xl font-bold font-heading text-[#3C3C3B] mb-6 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#719363]" />
                  Galerie photo du chantier
                </h2>
                <ProjectGallery gallery={gallery} fallbackImages={[mainImageUrl]} />
              </div>

              {/* Rich Text Details */}
              <div className="prose prose-slate max-w-none pt-8 border-t border-slate-100">
                <h2 className="text-2xl font-bold font-heading text-[#3C3C3B] mb-6">
                  Détails & Spécifications de l&apos;intervention
                </h2>
                {renderLexical(richTextContent)}
              </div>
            </div>

            {/* Sidebar Column: Sticky Technical Specs */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#719363] mb-6">
                    Fiche Technique Chantier
                  </h3>

                  <div className="space-y-5 divide-y divide-slate-200/60">
                    <div className="pt-3 first:pt-0 flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-[#719363]" /> Localisation
                      </span>
                      <span className="text-sm font-bold text-[#3C3C3B]">{project.location}</span>
                    </div>

                    <div className="pt-3 flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-[#719363]" /> Année de livraison
                      </span>
                      <span className="text-sm font-bold text-[#3C3C3B]">{project.year}</span>
                    </div>

                    <div className="pt-3 flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                        <User className="h-4 w-4 text-[#719363]" /> Maître d&apos;ouvrage
                      </span>
                      <span className="text-sm font-bold text-[#3C3C3B]">{project.client}</span>
                    </div>

                    <div className="pt-3 flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                        <Hammer className="h-4 w-4 text-[#719363]" /> Domaines
                      </span>
                      <span className="text-sm font-bold text-[#345030] capitalize">
                        {project.pole === 'renovation' ? 'Rénovation' : 'VRD & Extérieurs'}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-200">
                    <Link
                      href={`/devis?pole=${project.pole}&ref=${project.slug}`}
                      className="w-full inline-flex items-center justify-center font-bold bg-[#345030] text-white hover:bg-[#719363] rounded-xl py-3.5 px-4 text-sm shadow-md transition-all text-center"
                    >
                      Étudier un projet similaire
                    </Link>
                  </div>
                </div>

                <div className="bg-[#1c2419] text-white rounded-2xl p-6 border border-white/10">
                  <p className="text-xs font-bold text-[#9cbf8c] uppercase tracking-wider flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-4 w-4" /> Garantie GIC
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Ouvrage garanti sous couverture décennale. Suivi post-livraison assuré par nos ingénieurs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Projets Similaires */}
      <section className="py-16 sm:py-24 bg-slate-50 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold font-heading text-[#3C3C3B] mb-8">
            Autres chantiers à découvrir
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayOther.map((other, idx) => (
              <Reveal key={other.id} delay={idx * 120}>
                <div className="group relative flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                    <Image
                      src={('imageUrl' in other && other.imageUrl) || VISUALS.renovation.hero.src}
                      alt={other.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] font-bold text-[#719363] uppercase tracking-wider">
                      {other.pole === 'renovation' ? 'Rénovation' : 'VRD & Extérieur'}
                    </span>
                    <h4 className="text-base font-bold text-[#3C3C3B] mt-1 mb-2 line-clamp-1 group-hover:text-[#345030] transition-colors">
                      {other.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mb-4">{other.summary}</p>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#719363]" /> {other.location}
                      </span>
                      <span className="font-bold text-[#3C3C3B]">{other.year}</span>
                    </div>
                  </div>
                  <Link href={`/realisations/${other.slug}`} className="absolute inset-0 z-20 opacity-0" aria-label={other.title} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA Band */}
      <CtaBand telephone={organization.telephone} />
    </article>
  )
}
