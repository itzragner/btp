import type { CollectionConfig } from 'payload'
import { markAsReadOnView } from './hooks/markAsRead'

export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: {
    singular: 'Demande de devis',
    plural: 'Demandes de devis',
  },
  admin: {
    useAsTitle: 'name',
    // Regroupée avec CompanyRequests et JobApplications sous "Formulaires" dans le menu — voir
    // le même réglage sur ces deux collections.
    group: 'Formulaires',
    // Pas de colonne "isRead" séparée : le statut lu/non-lu est indiqué implicitement par le
    // style de la colonne "name" (voir TitleReadCell) plutôt qu'un true/false.
    defaultColumns: ['name', 'isFavorite', 'projectType', 'clientType', 'location', 'createdAt'],
  },
  hooks: {
    afterRead: [markAsReadOnView('leads')],
  },
  access: {
    create: () => true, // Publicly submissions allowed
    read: ({ req }) => !!req.user, // Admins only
    // Autorisé pour permettre le lu/non-lu et les favoris — le contenu de la demande lui-même
    // (description, coordonnées...) n'a pas de raison d'être modifié depuis l'admin.
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user, // Admins can delete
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
      name: 'projectType',
      type: 'select',
      required: true,
      options: [
        { label: 'Rénovation d\'intérieur', value: 'renovation' },
        { label: 'VRD & Aménagements Extérieurs', value: 'vrd' },
      ],
    },
    {
      name: 'clientType',
      type: 'select',
      required: true,
      options: [
        { label: 'Particulier', value: 'particulier' },
        { label: 'Professionnel', value: 'professionnel' },
        { label: 'Collectivité', value: 'collectivite' },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'approximateSurface',
      type: 'number',
    },
    {
      name: 'location',
      type: 'text',
      required: true,
    },
    {
      name: 'desiredDeadline',
      type: 'select',
      required: true,
      options: [
        { label: 'Urgent (Moins d\'un mois)', value: 'urgent' },
        { label: 'Moyen (1 à 3 mois)', value: 'medium' },
        { label: 'Long (Plus de 3 mois)', value: 'long' },
      ],
    },
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        components: {
          Cell: '/src/components/admin/cells/TitleReadCell#TitleReadCell',
        },
      },
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
    },
    {
      name: 'gdprConsent',
      type: 'checkbox',
      required: true,
    },
    {
      name: 'source',
      type: 'select',
      required: true,
      defaultValue: 'website_form',
      options: [
        { label: 'Formulaire Site Web', value: 'website_form' },
        { label: 'Chatbot IA', value: 'chatbot' },
      ],
    },
  ],
}
