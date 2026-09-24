import { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import RecrutementClient, { type JobOffer } from './RecrutementClient'

export const metadata: Metadata = {
  title: 'Recrutement & Solutions de Personnel BTP | GIC Constructions',
  description: 'Rejoignez les équipes GIC BTP ou formulez une demande de renfort de personnel qualifié pour vos chantiers. Solutions sur-mesure pour entreprises et candidats.',
  keywords: [
    'recrutement btp',
    'emploi maçon vrd',
    'conducteur de travaux',
    'renfort de personnel btp',
    'sous-traitance bâtiment',
    'gic recrutement',
    'offres d emploi vrd renovation'
  ],
  openGraph: {
    title: 'Recrutement & Solutions de Personnel BTP | GIC',
    description: 'Offres d\'emploi BTP et solutions de renfort d\'équipes pour entreprises du bâtiment.',
    type: 'website',
  },
}

export const revalidate = 60

// Offres affichées uniquement si la base est vide (voir src/seed.ts pour les faire passer en DB).
const FALLBACK_JOB_OFFERS: JobOffer[] = [
  {
    id: 'cond-travaux',
    title: 'Conducteur de Travaux Principal (H/F)',
    contract: 'CDI',
    location: 'Île-de-France / Siège GIC',
    experience: '5+ ans',
    trade: 'Conduite de Travaux & VRD',
    description: 'Pilotage complet de chantiers de rénovation globale et d\'aménagement VRD. Gestion du budget, des équipes et de la relation maîtrise d\'ouvrage.',
    requirements: ['Master ou diplôme d\'Ingénieur BTP / Génie Civil', 'Expérience solide en VRD et gros œuvres', 'Capacité de management d\'équipes pluridisciplinaires'],
  },
  {
    id: 'chef-vrd',
    title: 'Chef d\'Équipe VRD & Terrassement (H/F)',
    contract: 'CDI',
    location: 'Chantiers régionaux',
    experience: '3+ ans',
    trade: 'VRD & Travaux Publics',
    description: 'Organisation quotidienne des opérations de voirie, réseaux divers, pavage et terrassement. Encadrement des compagnons sur le terrain.',
    requirements: ['CACES à jour souhaités', 'Lecture de plans TP et traçage', 'Sens des responsabilités et respect des règles de sécurité'],
  },
  {
    id: 'macon-qualifie',
    title: 'Maçon Qualifié Gros Œuvre & Rénovation (H/F)',
    contract: 'CDI / Intérim',
    location: 'Île-de-France',
    experience: '2+ ans',
    trade: 'Maçonnerie & Structure',
    description: 'Réalisation d\'ouvrages en béton armé, ouvertures de murs porteurs, pose de fondations et maçonnerie de pierre / parpaings.',
    requirements: ['Maîtrise des techniques de coffrage et coulage', 'Rigueur sur les finitions', 'Esprit d\'équipe'],
  },
  {
    id: 'electricien-btp',
    title: 'Électricien Bâtiment & Second Œuvre (H/F)',
    contract: 'CDI',
    location: 'Île-de-France',
    experience: '2+ ans',
    trade: 'Second Œuvre & Électricité',
    description: 'Installation, tirage de câbles, mise aux normes des tableaux électriques et pose de sous-comptages pour chantiers de rénovation.',
    requirements: ['Habilitations électriques à jour (BR / B2V)', 'Polyvalence second œuvre appréciée'],
  },
]

export default async function RecrutementPage() {
  let jobOffers: JobOffer[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'job-offers',
      where: { status: { equals: 'published' } },
      sort: '-createdAt',
      limit: 50,
    })
    jobOffers = res.docs.map((job) => ({
      id: String(job.id),
      title: job.title,
      contract: job.contract,
      location: job.location,
      experience: job.experience,
      trade: job.trade,
      description: job.description,
      requirements: job.requirements.map((r) => r.requirement),
    }))
  } catch (error) {
    console.warn('Failed to fetch job offers from Payload CMS, using fallback data:', error)
  }

  return <RecrutementClient jobOffers={jobOffers.length > 0 ? jobOffers : FALLBACK_JOB_OFFERS} />
}
