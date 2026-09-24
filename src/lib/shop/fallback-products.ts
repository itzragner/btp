export interface FallbackProductVariant {
  label: string
  priceModifier: number
  stock: number
}

export interface FallbackProduct {
  id: string
  slug: string
  name: string
  shortDescription: string
  price: number
  compareAtPrice?: number
  sku: string
  category: 'materiaux' | 'entretien' | 'decoration' | 'outillage'
  weight: number
  stock: number
  variants: FallbackProductVariant[]
  images: never[]
}

export const categoryLabels: Record<FallbackProduct['category'], string> = {
  materiaux: 'Matériaux',
  entretien: "Produits d'entretien",
  decoration: 'Décoration',
  outillage: 'Outillage',
}

/** Catalogue de démonstration, utilisé tant que la boutique Payload est vide. */
export const fallbackProducts: FallbackProduct[] = [
  {
    id: 'fallback-p1',
    slug: 'enduit-de-lissage-5kg',
    name: 'Enduit de lissage 5kg',
    shortDescription: "Enduit de finition prêt à l'emploi pour murs et plafonds, avant mise en peinture.",
    price: 1290,
    sku: 'GIC-ENDUIT-5KG',
    category: 'materiaux',
    weight: 5,
    stock: 40,
    variants: [],
    images: [],
  },
  {
    id: 'fallback-p2',
    slug: 'peinture-facade-10l',
    name: 'Peinture façade 10L',
    shortDescription: 'Peinture façade microporeuse haute résistance aux intempéries, disponible en deux teintes.',
    price: 5900,
    compareAtPrice: 6900,
    sku: 'GIC-PEINT-FAC-10L',
    category: 'materiaux',
    weight: 12,
    stock: 15,
    variants: [
      { label: 'Blanc', priceModifier: 0, stock: 9 },
      { label: 'Gris clair', priceModifier: 200, stock: 6 },
    ],
    images: [],
  },
  {
    id: 'fallback-p3',
    slug: 'nettoyant-terrasse-pavés-5l',
    name: 'Nettoyant terrasse & pavés 5L',
    shortDescription: 'Traitement anti-mousse et anti-salissures pour terrasses, allées et pavages extérieurs.',
    price: 1890,
    sku: 'GIC-NET-TERR-5L',
    category: 'entretien',
    weight: 5.5,
    stock: 30,
    variants: [],
    images: [],
  },
  {
    id: 'fallback-p4',
    slug: 'kit-entretien-bois-exterieur',
    name: "Kit d'entretien bois extérieur",
    shortDescription: 'Saturateur et brosse pour l\'entretien des terrasses et clôtures en bois naturel.',
    price: 3490,
    sku: 'GIC-KIT-BOIS',
    category: 'entretien',
    weight: 3,
    stock: 20,
    variants: [],
    images: [],
  },
  {
    id: 'fallback-p5',
    slug: 'pot-decoratif-beton-cire',
    name: 'Pot décoratif béton ciré',
    shortDescription: "Pot de jardin en béton ciré, finition mate, pour valoriser vos aménagements extérieurs.",
    price: 4500,
    sku: 'GIC-POT-BETON',
    category: 'decoration',
    weight: 6,
    stock: 12,
    variants: [
      { label: 'Anthracite', priceModifier: 0, stock: 7 },
      { label: 'Terre cuite', priceModifier: 0, stock: 5 },
    ],
    images: [],
  },
  {
    id: 'fallback-p6',
    slug: 'niveau-laser-croix-360',
    name: 'Niveau laser croix 360°',
    shortDescription: 'Niveau laser autonivelant pour la pose de carrelage, cloisons et aménagements de précision.',
    price: 8900,
    sku: 'GIC-LASER-360',
    category: 'outillage',
    weight: 1.2,
    stock: 8,
    variants: [],
    images: [],
  },
]
