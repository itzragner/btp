/**
 * Importe dans Payload le contenu de démonstration qui vivait en dur dans le code (fallback
 * partners/réalisations affichés uniquement quand la base est vide). Une fois ce script exécuté,
 * ce même contenu devient éditable depuis /admin — les tableaux de fallback dans les pages restent
 * en place comme filet de sécurité si la base est vidée un jour, mais ne sont plus la source réelle.
 *
 * Idempotent : peut être relancé sans dupliquer les données (vérifie l'existant par nom/slug).
 *
 * Usage : pnpm seed
 */
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.resolve(dirname, '../public')

// --- Petits constructeurs de nœuds Lexical (format complet, éditable depuis l'admin) ---

function text(value: string, format = 0) {
  return { type: 'text', version: 1, text: value, format, mode: 'normal', style: '', detail: 0 }
}

function paragraph(children: ReturnType<typeof text>[]) {
  return { type: 'paragraph', version: 1, format: '', indent: 0, direction: 'ltr' as const, textFormat: 0, children }
}

function heading(tag: 'h2' | 'h3', value: string) {
  return { type: 'heading', tag, version: 1, format: '', indent: 0, direction: 'ltr' as const, children: [text(value)] }
}

function bulletList(items: string[]) {
  return {
    type: 'list',
    tag: 'ul',
    listType: 'bullet',
    start: 1,
    version: 1,
    format: '',
    indent: 0,
    direction: 'ltr' as const,
    children: items.map((item) => ({
      type: 'listitem',
      version: 1,
      format: '',
      indent: 0,
      direction: 'ltr' as const,
      value: 1,
      children: [text(item)],
    })),
  }
}

// Le type généré par Payload pour `richText` est très strict ; on construit ce JSON à la main
// (structure Lexical valide) donc on le passe tel quel plutôt que de sur-typer les helpers ci-dessus.
function richText(children: unknown[]): any {
  return { root: { type: 'root', version: 1, format: '', indent: 0, direction: 'ltr' as const, children } }
}

// --- Données à importer (issues des tableaux de fallback existants) ---

const partnersToSeed = [
  { name: 'Sanofi', image: 'images/partners/partner_2.png' },
  { name: 'Colas', image: 'images/partners/partner_1.png' },
  { name: 'Bouygues', image: 'images/partners/partner_3.png' },
  { name: 'Disneyland Paris', image: 'images/partners/partner_4.png' },
  { name: 'Citeos', image: 'images/partners/partner_5.png' },
  { name: 'Eiffage', image: 'images/partners/eiffage.png' },
  { name: 'Grand Paris Aménagement', image: 'images/partners/grand-paris-amenagement.png' },
  { name: 'Transdev', image: 'images/partners/transdev.png' },
  { name: 'Intermarché', image: 'images/partners/intermarche.png' },
]

const realisationsToSeed = [
  {
    title: 'Rénovation complète appartement Haussmannien',
    slug: 'renovation-appartement-haussmannien',
    pole: 'renovation' as const,
    summary: "Remise à neuf complète d'un appartement de 90m² avec conservation des moulures et optimisation énergétique.",
    location: 'Paris 8e',
    year: 2024,
    client: 'Particulier',
    image: 'images/placeholders/renovation_haussmannien.png',
    content: richText([
      paragraph([
        text(
          "Ce projet consistait à rénover entièrement un appartement de type Haussmannien de 90m² situé dans le 8ème arrondissement de Paris. Notre client souhaitait moderniser l'habitat tout en préservant le charme de l'ancien (parquet point de Hongrie, moulures, cheminées).",
        ),
      ]),
      heading('h3', 'Prestations réalisées'),
      bulletList([
        "Dépose des anciennes cloisons pour ouvrir la cuisine sur le double séjour.",
        'Restauration complète du parquet point de Hongrie (ponçage, vitrification).',
        "Remise aux normes complète de l'électricité et de la plomberie.",
        'Isolation thermique par l\'intérieur (murs donnant sur cour) et faux plafonds acoustiques.',
      ]),
    ]),
  },
  {
    title: 'Aménagement de cour extérieure & pavage',
    slug: 'amenagement-cour-exterieure-pavage',
    pole: 'vrd' as const,
    summary: "Création d'une allée carrossable en béton désactivé et pose de pavés rustiques pour une entrée de villa.",
    location: 'Meudon (92)',
    year: 2023,
    client: 'Particulier',
    image: 'images/placeholders/vrd_pavage_cour.png',
    content: richText([
      paragraph([
        text(
          "Pour ce chantier d'aménagement extérieur à Meudon, l'objectif était de redessiner l'accès principal d'une propriété privée. Nous avons combiné un pavage robuste pour les bordures et un béton désactivé de ton pierre pour l'allée principale.",
        ),
      ]),
      heading('h3', 'Prestations réalisées'),
      bulletList([
        'Décaissement de sol sur 30cm et pose de géotextile de protection.',
        'Coulage de dalle béton désactivé sur 120m².',
        'Pose sur lit de sable de pavés rustiques pour délimiter les allées.',
        'Raccordement des caniveaux d\'évacuation au réseau pluvial.',
      ]),
    ]),
  },
  {
    title: 'Rénovation de bureaux d\'entreprise',
    slug: 'renovation-bureaux-entreprise',
    pole: 'renovation' as const,
    summary: 'Cloisonnement acoustique, peinture aux normes RSE et pose de sols souples pour un espace coworking.',
    location: 'Boulogne-Billancourt (92)',
    year: 2024,
    client: 'Professionnel',
    image: 'images/placeholders/renovation_bureaux.png',
    content: richText([
      paragraph([
        text(
          'Nous avons accompagné cette entreprise dans le réaménagement complet de ses bureaux pour accueillir 40 collaborateurs en espace coworking flexible.',
        ),
      ]),
      heading('h3', 'Prestations réalisées'),
      bulletList([
        "Installation de cloisons acoustiques amovibles pour les cabines d'appel.",
        'Peinture murale dépolluante et sans COV.',
        'Pose de dalles de moquette acoustique grand trafic.',
      ]),
    ]),
  },
  {
    title: 'Terrassement de piscine & aménagement paysager',
    slug: 'terrassement-piscine-amenagement-paysager',
    pole: 'vrd' as const,
    summary: "Creusement du bassin, raccordement technique aux réseaux, et création d'un entourage de terrasse en lames composite.",
    location: 'Versailles (78)',
    year: 2023,
    client: 'Particulier',
    image: 'images/placeholders/vrd_pavage_cour.png',
    content: richText([
      paragraph([
        text(
          "Creusement du bassin, raccordement technique aux réseaux, et création d'un entourage de terrasse en lames composite pour cette propriété de Versailles.",
        ),
      ]),
    ]),
  },
]

async function findOrUploadMedia(payload: Awaited<ReturnType<typeof getPayload>>, relativeImagePath: string, alt: string) {
  const filename = path.basename(relativeImagePath)

  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: filename } },
    limit: 1,
  })
  if (existing.docs.length > 0) {
    return existing.docs[0]
  }

  return payload.create({
    collection: 'media',
    data: { alt },
    filePath: path.resolve(publicDir, relativeImagePath),
  })
}

async function seedPartners(payload: Awaited<ReturnType<typeof getPayload>>) {
  let created = 0
  let skipped = 0

  for (const partner of partnersToSeed) {
    const existing = await payload.find({
      collection: 'partners',
      where: { name: { equals: partner.name } },
      limit: 1,
    })
    if (existing.docs.length > 0) {
      skipped++
      continue
    }

    const logo = await findOrUploadMedia(payload, partner.image, `Logo ${partner.name}`)
    await payload.create({
      collection: 'partners',
      data: { name: partner.name, logo: logo.id },
    })
    created++
  }

  console.log(`Partners : ${created} créé(s), ${skipped} déjà présent(s).`)
}

async function seedRealisations(payload: Awaited<ReturnType<typeof getPayload>>) {
  let created = 0
  let skipped = 0

  for (const realisation of realisationsToSeed) {
    const existing = await payload.find({
      collection: 'realisations',
      where: { slug: { equals: realisation.slug } },
      limit: 1,
    })
    if (existing.docs.length > 0) {
      skipped++
      continue
    }

    const photo = await findOrUploadMedia(payload, realisation.image, `Photo du chantier ${realisation.title}`)
    await payload.create({
      collection: 'realisations',
      data: {
        title: realisation.title,
        slug: realisation.slug,
        pole: realisation.pole,
        summary: realisation.summary,
        content: realisation.content,
        gallery: [photo.id],
        location: realisation.location,
        year: realisation.year,
        client: realisation.client,
      },
    })
    created++
  }

  console.log(`Réalisations : ${created} créée(s), ${skipped} déjà présente(s).`)
}

// Offres qui vivaient en dur dans RecrutementClient.tsx (page /recrutement) — voir le fallback
// du même nom dans src/app/(marketing)/recrutement/page.tsx, conservé comme filet de sécurité.
const jobOffersToSeed = [
  {
    title: 'Conducteur de Travaux Principal (H/F)',
    slug: 'conducteur-travaux-principal',
    contract: 'CDI',
    location: 'Île-de-France / Siège GIC',
    experience: '5+ ans',
    trade: 'Conduite de Travaux & VRD',
    description: "Pilotage complet de chantiers de rénovation globale et d'aménagement VRD. Gestion du budget, des équipes et de la relation maîtrise d'ouvrage.",
    requirements: [
      "Master ou diplôme d'Ingénieur BTP / Génie Civil",
      'Expérience solide en VRD et gros œuvres',
      "Capacité de management d'équipes pluridisciplinaires",
    ],
  },
  {
    title: "Chef d'Équipe VRD & Terrassement (H/F)",
    slug: 'chef-equipe-vrd-terrassement',
    contract: 'CDI',
    location: 'Chantiers régionaux',
    experience: '3+ ans',
    trade: 'VRD & Travaux Publics',
    description: 'Organisation quotidienne des opérations de voirie, réseaux divers, pavage et terrassement. Encadrement des compagnons sur le terrain.',
    requirements: [
      'CACES à jour souhaités',
      'Lecture de plans TP et traçage',
      'Sens des responsabilités et respect des règles de sécurité',
    ],
  },
  {
    title: 'Maçon Qualifié Gros Œuvre & Rénovation (H/F)',
    slug: 'macon-qualifie-gros-oeuvre-renovation',
    contract: 'CDI / Intérim',
    location: 'Île-de-France',
    experience: '2+ ans',
    trade: 'Maçonnerie & Structure',
    description: "Réalisation d'ouvrages en béton armé, ouvertures de murs porteurs, pose de fondations et maçonnerie de pierre / parpaings.",
    requirements: [
      'Maîtrise des techniques de coffrage et coulage',
      'Rigueur sur les finitions',
      "Esprit d'équipe",
    ],
  },
  {
    title: 'Électricien Bâtiment & Second Œuvre (H/F)',
    slug: 'electricien-batiment-second-oeuvre',
    contract: 'CDI',
    location: 'Île-de-France',
    experience: '2+ ans',
    trade: 'Second Œuvre & Électricité',
    description: 'Installation, tirage de câbles, mise aux normes des tableaux électriques et pose de sous-comptages pour chantiers de rénovation.',
    requirements: [
      'Habilitations électriques à jour (BR / B2V)',
      'Polyvalence second œuvre appréciée',
    ],
  },
]

async function seedJobOffers(payload: Awaited<ReturnType<typeof getPayload>>) {
  let created = 0
  let skipped = 0

  for (const job of jobOffersToSeed) {
    const existing = await payload.find({
      collection: 'job-offers',
      where: { slug: { equals: job.slug } },
      limit: 1,
    })
    if (existing.docs.length > 0) {
      skipped++
      continue
    }

    await payload.create({
      collection: 'job-offers',
      data: {
        title: job.title,
        slug: job.slug,
        status: 'published',
        contract: job.contract,
        location: job.location,
        experience: job.experience,
        trade: job.trade,
        description: job.description,
        requirements: job.requirements.map((requirement) => ({ requirement })),
      },
    })
    created++
  }

  console.log(`Offres d'emploi : ${created} créée(s), ${skipped} déjà présente(s).`)
}

async function run() {
  const payload = await getPayload({ config: configPromise })

  console.log('Import du contenu de démonstration dans Payload...')
  await seedPartners(payload)
  await seedRealisations(payload)
  await seedJobOffers(payload)
  console.log('Terminé. Le contenu est maintenant éditable depuis /admin.')

  // Ferme le pool de connexions proprement : évite process.exit() juste après des console.log,
  // qui peut tronquer la sortie stdout sur Windows quand elle est redirigée (pipe non synchrone).
  await payload.destroy()
}

// `payload run` fait `await import(scriptPath)` : ce top-level await est nécessaire pour que
// la CLI attende réellement la fin du script avant d'appeler son propre process.exit() — sans
// lui, le process est tué avant même que la connexion à Postgres ne s'établisse.
await run().catch((error) => {
  console.error('Échec du seed :', error)
  process.exitCode = 1
})
