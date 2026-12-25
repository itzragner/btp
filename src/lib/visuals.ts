/**
 * Centralisation de l'iconographie et des visuels du site GIC.
 * Photos libres de droits (Licence Unsplash, usage commercial sans attribution obligatoire).
 * 
 * Toutes les images reflètent l'activité réelle de GIC :
 * - Bâtiments contemporains & structures architecturales
 * - Rénovations intérieures modernes & haut de gamme
 * - Travaux publics, voirie, aménagement urbain & VRD
 * - Équipes & matériel de chantier professionnel sans marque tierce
 * 
 * TODO: Remplacer progressivement par les vraies photos de chantier fournies par le client.
 */

export interface VisualItem {
  src: string
  alt: string
  position?: string
  caption?: string
}

export const VISUALS = {
  // --- HERO HOMEPAGE ---
  hero: [
    {
      key: 'construction',
      label: 'Construction',
      title: 'Bâtiments contemporains & édifices majeurs',
      caption: 'Structures béton architectonique, façades modernes et maîtrise d’ouvrage exigeante.',
      src: 'https://images.unsplash.com/photo-1614595737683-1740e41bfaac?w=2400&auto=format&fit=crop',
      alt: 'Édifice contemporain aux lignes épurées en béton et verre',
      position: 'center 40%',
    },
    {
      key: 'renovation',
      label: 'Rénovation',
      title: 'Réhabilitation & rénovation d’exception',
      caption: 'Rénovation complète de bâtiments, locaux professionnels et résidences privées.',
      src: '/images/renovation-interieure.jpg',
      alt: 'Intérieur rénové contemporain avec bel escalier bois, séjour ouvert et lumière naturelle',
      position: 'center 50%',
    },
    {
      key: 'amenagement',
      label: 'Aménagement',
      title: 'Espaces publics & parvis urbains',
      caption: 'Aménagements paysagers, dallages minéraux et espaces extérieurs durables.',
      src: '/images/amenagement-exterieur-vrd.jpg',
      alt: 'Aménagement extérieur contemporain avec rampe pavée et murets en béton architectonique',
      position: 'center 50%',
    },
    {
      key: 'travaux-publics',
      label: 'Travaux publics',
      title: 'Infrastructures & voirie',
      caption: 'Travaux de voirie, réseaux d’assainissement et aménagement du territoire.',
      src: 'https://images.unsplash.com/photo-1465447142348-e9952c393450?w=2400&auto=format&fit=crop',
      alt: 'Voirie moderne et infrastructure routière structurée',
      position: 'center 50%',
    },
    {
      key: 'vrd',
      label: 'VRD & terrassement',
      title: 'Terrassement & réseaux divers',
      caption: 'Préparation des sols, viabilisation et terrassement de grande ampleur.',
      src: '/images/amenagement-exterieur-vrd.jpg',
      alt: 'Aménagement extérieur et voirie avec pavage contemporain et muret en béton architectonique',
      position: 'center 50%',
    },
  ],

  // --- PAGES MÉTIERS ---
  renovation: {
    hero: {
      src: '/images/renovation-interieure.jpg',
      alt: 'Rénovation intérieure contemporaine d’un espace de vie lumineux avec escalier bois et cuisine ouverte',
    },
    intro: {
      src: '/images/renovation-interieure.jpg',
      alt: 'Chantier de rénovation avec matériaux nobles et finitions soignées',
    },
    services: [
      {
        title: 'Gros œuvre & Reprise en sous-œuvre',
        description: 'Ouverture de murs porteurs, pose de pannes métalliques IPN, consolidation des structures existantes.',
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&auto=format&fit=crop',
      },
      {
        title: 'Second œuvre & Fluides',
        description: 'Électricité aux normes NF C 15-100, plomberie sanitaire encastrée, réseaux de chauffage et ventilation.',
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&auto=format&fit=crop',
      },
      {
        title: 'Plâtrerie & Isolation thermique/phonique',
        description: 'Doublage acoustique, cloisons modulaires, faux-plafonds suspendus avec gorges lumineuses.',
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&auto=format&fit=crop',
      },
      {
        title: 'Finitions sur-mesure & Sols',
        description: 'Pose de parquet massif, carrelage grand format, bétons cirés et peintures haute résistance.',
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&auto=format&fit=crop',
      },
    ],
  },

  vrd: {
    hero: {
      src: '/images/amenagement-exterieur-vrd.jpg',
      alt: 'Aménagement extérieur contemporain avec rampe d’accès pavée et muret béton architectonique',
    },
    intro: {
      src: '/images/amenagement-exterieur-vrd.jpg',
      alt: 'Aménagement extérieur en pierre naturelle et voirie soignée',
    },
    services: [
      {
        title: 'Terrassement & Viabilisation',
        description: 'Décaissement, décapage de terre végétale, remblaiement compacté et viabilisation complète de parcelles.',
        image: 'https://images.unsplash.com/photo-1534097575056-ddba81f714c8?w=1200&auto=format&fit=crop',
      },
      {
        title: 'Voirie & Enrobés',
        description: 'Création d’accès poids lourds, enrobés à chaud, pavage et bordures en granit résistant.',
        image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&auto=format&fit=crop',
      },
      {
        title: 'Réseaux d’assainissement & Pluvial',
        description: 'Pose de réseaux d’eaux usées et pluviales, bassins de rétention, noues paysagères et séparateurs d’hydrocarbures.',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&auto=format&fit=crop',
      },
      {
        title: 'Aménagements urbains & Paysagers',
        description: 'Création de parvis, murets en pierre, dallages extérieurs, clôtures rigides et éclairages enterrés.',
        image: 'https://images.unsplash.com/photo-1569227997603-33b9f12af927?w=1200&auto=format&fit=crop',
      },
    ],
  },

  // --- INSTITUTIONNEL & SOCIÉTÉ ---
  about: {
    hero: {
      src: '/images/contact-hero.jpg',
      alt: 'Responsable GIC en rendez-vous professionnel et suivi de dossiers',
    },
    manifesto: {
      src: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?w=1600&auto=format&fit=crop',
      alt: 'Conducteur de travaux vérifiant les plans sur un chantier moderne',
    },
    profiles: {
      particuliers: {
        src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop',
        alt: 'Maison contemporaine rénovée pour un particulier',
      },
      professionnels: {
        src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop',
        alt: 'Bureaux professionnels réaménagés avec modernité',
      },
      collectivites: {
        src: 'https://images.unsplash.com/photo-1569227997603-33b9f12af927?w=1200&auto=format&fit=crop',
        alt: 'Parvis et espace public aménagé pour une collectivité',
      },
    },
  },

  // --- CONTACT & DEVIS ---
  contact: {
    hero: {
      src: '/images/contact-hero.jpg',
      alt: 'Responsable GIC en échange téléphonique et suivi d’affaires',
    },
    map: {
      src: '/images/ile-de-france-paris.jpg',
      alt: 'Vue panoramique de Paris et l’Île-de-France — Zone d’intervention GIC',
    },
  },

  // --- RÉALISATIONS ---
  realisations: {
    hero: {
      src: 'https://images.unsplash.com/photo-1614595737683-1740e41bfaac?w=2000&auto=format&fit=crop',
      alt: 'Portfolio de réalisations en bâtiment et travaux publics',
    },
  },

  // --- PAGES SECONDAIRES & LÉGAL ---
  recrutement: {
    hero: {
      src: '/images/recrutement-hero.jpg',
      alt: 'Partenariat et poignée de main professionnelle BTP GIC',
    },
  },
  boutique: {
    hero: {
      src: '/images/boutique-hero.jpg',
      alt: 'Rayonnage et stockage de matériaux professionnels GIC',
    },
  },
  legal: {
    hero: {
      src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=2000&auto=format&fit=crop',
      alt: 'Édifice architectural moderne représentant la conformité et la rigueur',
    },
  },
} as const
