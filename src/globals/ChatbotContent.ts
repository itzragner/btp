import type { GlobalConfig } from 'payload'

/**
 * Contenu éditable du chatbot (FAQ + présentation des services), affiché dans le widget de chat
 * du site public — voir src/lib/chatbot/getChatbotContent.ts pour la lecture côté front et
 * src/lib/chatbot/conversation-tree.ts (buildChatTree) pour la construction dynamique des nœuds
 * de conversation à partir de ce contenu.
 *
 * Le parcours de qualification du devis (type de projet, surface, budget, ville, délai...) N'EST
 * PAS éditable ici — ces questions sont directement liées aux champs/à la validation de la fiche
 * "Demande de devis" (voir src/lib/validation/devis.ts), les rendre librement modifiables
 * risquerait de produire des devis mal formés.
 */
export const ChatbotContent: GlobalConfig = {
  slug: 'chatbot-content',
  label: 'Chatbot — FAQ & Services',
  access: {
    read: () => true,
    update: ({ req }) => !!req.user,
  },
  fields: [
    {
      name: 'faqEntries',
      type: 'array',
      label: 'Questions fréquentes (FAQ)',
      labels: { singular: 'Question', plural: 'Questions' },
      minRows: 1,
      admin: {
        description:
          "Affichées dans le chat comme boutons de question, dans l'ordre ci-dessous. Ajoutez, retirez ou réordonnez librement.",
      },
      fields: [
        {
          name: 'question',
          type: 'text',
          required: true,
          admin: { description: 'Texte du bouton, ex: "Sous combien de temps ai-je une réponse ?"' },
        },
        {
          name: 'answer',
          type: 'textarea',
          required: true,
        },
      ],
      defaultValue: [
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
    },
    {
      name: 'services',
      type: 'group',
      label: 'Présentation des services',
      fields: [
        {
          name: 'renovationText',
          type: 'textarea',
          required: true,
          label: 'Rénovation Intérieure',
          defaultValue:
            "Spécialistes du second œuvre, nous intervenons sur : les cloisons, faux plafonds et aménagement de combles ; l'isolation thermique et acoustique ; la peinture, les sols et revêtements (parquet, carrelage). Nous garantissons des finitions soignées et des délais respectés, avec un interlocuteur unique pour coordonner tous les corps d'état.",
        },
        {
          name: 'vrdText',
          type: 'textarea',
          required: true,
          label: 'VRD & Aménagements Extérieurs',
          defaultValue:
            "Du terrassement aux finitions paysagères : terrassement, gros œuvre et assainissement (raccordements réseaux, gestion des eaux pluviales) ; pavage, dallage et création d'allées ; terrasses (bois, composite, dalles) et clôtures. Nous adaptons nos méthodes à la topographie de votre terrain.",
        },
      ],
    },
  ],
}
