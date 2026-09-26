import { getPayload } from 'payload'
import configPromise from '@payload-config'

export interface ChatbotFaqEntry {
  question: string
  answer: string
}

export interface ChatbotContentData {
  faqEntries: ChatbotFaqEntry[]
  services: {
    renovationText: string
    vrdText: string
  }
}

/**
 * Repli utilisé si Payload est injoignable, ou tant que personne n'a encore modifié le Global
 * "Chatbot — FAQ & Services" — identique au `defaultValue` défini dans
 * src/globals/ChatbotContent.ts, pour ne jamais afficher un chat vide.
 */
const FALLBACK: ChatbotContentData = {
  faqEntries: [
    {
      question: 'Sous combien de temps ai-je une réponse ?',
      answer:
        'Nous nous engageons à vous répondre sous 48h ouvrées après réception de votre demande, avec un devis détaillé poste par poste.',
    },
    {
      question: 'Dans quelles zones intervenez-vous ?',
      answer:
        "Nous intervenons sur l'ensemble de la région Île-de-France : Paris, Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne, Seine-et-Marne, Yvelines, Essonne et Val-d'Oise.",
    },
    {
      question: 'Vos travaux sont-ils garantis ?',
      answer:
        'Oui. Tous nos ouvrages sont couverts par une assurance responsabilité civile décennale, et nous respectons strictement les normes NF et DTU en vigueur.',
    },
    {
      question: 'Quels types de travaux réalisez-vous ?',
      answer:
        'Nous intervenons sur deux grands pôles : la Rénovation Intérieure (second œuvre, isolation, peinture et revêtements) et les VRD & Aménagements Extérieurs (terrassement, pavage, terrasses et clôtures).',
    },
    {
      question: 'Le devis est-il gratuit ?',
      answer: "Oui, l'établissement de votre devis est entièrement gratuit et sans engagement de votre part.",
    },
    {
      question: 'Aurai-je un seul interlocuteur ?',
      answer:
        "Oui, un conducteur de travaux dédié coordonne l'ensemble des corps d'état et vous accompagne du premier rendez-vous jusqu'à la remise des clés.",
    },
  ],
  services: {
    renovationText:
      "Spécialistes du second œuvre, nous intervenons sur : les cloisons, faux plafonds et aménagement de combles ; l'isolation thermique et acoustique ; la peinture, les sols et revêtements (parquet, carrelage). Nous garantissons des finitions soignées et des délais respectés, avec un interlocuteur unique pour coordonner tous les corps d'état.",
    vrdText:
      "Du terrassement aux finitions paysagères : terrassement, gros œuvre et assainissement (raccordements réseaux, gestion des eaux pluviales) ; pavage, dallage et création d'allées ; terrasses (bois, composite, dalles) et clôtures. Nous adaptons nos méthodes à la topographie de votre terrain.",
  },
}

export async function getChatbotContent(): Promise<ChatbotContentData> {
  try {
    const payload = await getPayload({ config: configPromise })
    const content = await payload.findGlobal({ slug: 'chatbot-content' })

    const faqEntries = (content.faqEntries || [])
      .filter((entry): entry is { question: string; answer: string; id?: string | null } => Boolean(entry?.question && entry?.answer))
      .map((entry) => ({ question: entry.question, answer: entry.answer }))

    return {
      faqEntries: faqEntries.length > 0 ? faqEntries : FALLBACK.faqEntries,
      services: {
        renovationText: content.services?.renovationText || FALLBACK.services.renovationText,
        vrdText: content.services?.vrdText || FALLBACK.services.vrdText,
      },
    }
  } catch (error) {
    console.warn('Failed to fetch chatbot content from Payload, using fallback values:', error)
    return FALLBACK
  }
}
