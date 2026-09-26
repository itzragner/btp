import type { CollectionConfig } from 'payload'
import { markAsReadOnView } from './hooks/markAsRead'

/**
 * Questions libres posées via le chatbot (option "💬 Poser une question personnalisée" dans la
 * FAQ — voir faq_custom_question/faq_custom_email dans conversation-tree.ts) quand aucune réponse
 * prédéfinie ne convient. Pas de réponse automatique : l'équipe recontacte le visiteur par email,
 * voir src/app/actions/chatbotMessages.ts pour la Server Action qui crée ces documents.
 */
export const ChatbotMessages: CollectionConfig = {
  slug: 'chatbot-messages',
  labels: {
    singular: 'Question via chatbot',
    plural: 'Questions via chatbot',
  },
  admin: {
    useAsTitle: 'email',
    group: 'Formulaires',
    // Pas de colonne "isRead" séparée : le statut lu/non-lu est indiqué implicitement par le
    // style de la colonne "email" (voir TitleReadCell) plutôt qu'un true/false.
    defaultColumns: ['email', 'isFavorite', 'question', 'status', 'createdAt'],
  },
  hooks: {
    afterRead: [markAsReadOnView('chatbot-messages')],
  },
  access: {
    create: () => true, // Soumission publique via le chatbot
    read: ({ req }) => !!req.user, // Admins uniquement
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    {
      name: 'isRead',
      type: 'checkbox',
      defaultValue: false,
      label: 'Lu',
      admin: { position: 'sidebar' },
    },
    {
      name: 'isFavorite',
      type: 'checkbox',
      defaultValue: false,
      label: '⭐ Favori',
      admin: {
        position: 'sidebar',
        components: {
          Cell: '/src/components/admin/cells/FavoriteCell#FavoriteCell',
        },
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'Nouvelle', value: 'new' },
        { label: 'Répondue', value: 'answered' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      admin: {
        description: 'Adresse à laquelle recontacter le visiteur.',
        components: {
          Cell: '/src/components/admin/cells/TitleReadCell#TitleReadCell',
        },
      },
    },
    {
      name: 'question',
      type: 'textarea',
      required: true,
    },
  ],
}
