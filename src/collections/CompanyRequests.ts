import type { CollectionConfig } from 'payload'
import { markAsReadOnView } from './hooks/markAsRead'

/**
 * Demandes de renfort d'équipe soumises par des entreprises depuis /recrutement (onglet
 * "Sociétés"). Auparavant, ce formulaire ne faisait qu'afficher un message de succès factice
 * sans rien enregistrer — voir src/app/actions/recruitment.ts pour la Server Action qui crée
 * ces documents.
 */
export const CompanyRequests: CollectionConfig = {
  slug: 'company-requests',
  labels: {
    singular: 'Demande de renfort',
    plural: 'Demandes de renfort (Sociétés)',
  },
  admin: {
    useAsTitle: 'companyName',
    group: 'Formulaires',
    // Pas de colonne "isRead" séparée : le statut lu/non-lu est indiqué implicitement par le
    // style de la colonne "companyName" (voir TitleReadCell) plutôt qu'un true/false.
    defaultColumns: ['companyName', 'isFavorite', 'contactName', 'needType', 'status', 'createdAt'],
  },
  hooks: {
    afterRead: [markAsReadOnView('company-requests')],
  },
  access: {
    create: () => true, // Soumission publique via Server Action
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
        { label: 'Contactée', value: 'contacted' },
        { label: 'Clôturée', value: 'closed' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'companyName',
      type: 'text',
      required: true,
      label: 'Raison sociale',
      admin: {
        components: {
          Cell: '/src/components/admin/cells/TitleReadCell#TitleReadCell',
        },
      },
    },
    {
      name: 'contactName',
      type: 'text',
      required: true,
      label: 'Nom du responsable',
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
      name: 'needType',
      type: 'select',
      required: true,
      label: 'Corps de métier recherché',
      options: [
        { label: "Renfort d'équipe VRD & Terrassement", value: "Renfort d'équipe VRD" },
        { label: 'Maçonnerie Gros Œuvre', value: 'Maçonnerie Gros Oeuvre' },
        { label: 'Second Œuvre & Finitions', value: 'Second Oeuvre & Finitions' },
        { label: 'Encadrement / Chef de chantier', value: 'Encadrement & Chef de chantier' },
        { label: 'Équipe complète clé en main', value: 'Équipe complète clé en main' },
      ],
    },
    {
      name: 'headcount',
      type: 'select',
      required: true,
      label: 'Effectif estimé',
      options: [
        { label: '1 intervenant', value: '1 personne' },
        { label: '2 à 5 compagnons', value: '2 à 5 personnes' },
        { label: '6 à 15 compagnons', value: '6 à 15 personnes' },
        { label: 'Plus de 15 personnes (Grand chantier)', value: 'Plus de 15 personnes' },
      ],
    },
    {
      name: 'message',
      type: 'textarea',
      label: 'Précisions sur le chantier',
    },
    {
      name: 'gdprConsent',
      type: 'checkbox',
      required: true,
      label: 'Consentement RGPD',
    },
  ],
}
