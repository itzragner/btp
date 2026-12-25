import type { GlobalConfig } from 'payload'

/**
 * Coordonnées et informations légales de l'entreprise, éditables depuis /admin
 * (Globals → Coordonnées de l'entreprise). Aucune valeur réelle n'est écrite dans le code : un
 * champ laissé vide est simplement masqué sur le site.
 */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Coordonnées de l\'entreprise',
  access: {
    read: () => true,
    update: ({ req }) => !!req.user,
  },
  fields: [
    {
      name: 'legalName',
      type: 'text',
      required: true,
    },
    {
      name: 'brandName',
      type: 'text',
      required: true,
    },
    {
      name: 'legalForm',
      type: 'text',
      required: true,
      label: 'Forme juridique',
      admin: { description: "Ex : SAS, SARL, EURL... Affiché dans les Mentions Légales." },
    },
    {
      name: 'foundingYear',
      type: 'number',
      required: true,
      label: 'Année de création',
    },
    {
      name: 'siret',
      type: 'text',
      required: true,
      label: 'Numéro SIRET',
      admin: { description: 'Obligatoire pour les Mentions Légales (article 6 LCEN).' },
    },
    {
      name: 'rcs',
      type: 'group',
      label: 'Immatriculation RCS',
      admin: { description: "Registre du Commerce et des Sociétés — obligatoire pour les Mentions Légales." },
      fields: [
        {
          name: 'number',
          type: 'text',
          required: true,
          label: "Numéro d'immatriculation",
        },
        {
          name: 'city',
          type: 'text',
          required: true,
          label: 'Ville du greffe',
        },
      ],
    },
    {
      name: 'capitalSocial',
      type: 'text',
      required: true,
      label: 'Capital social',
      admin: { description: 'Ex : 10 000 €.' },
    },
    {
      name: 'vatNumber',
      type: 'text',
      label: 'TVA intracommunautaire',
    },
    {
      name: 'apeCode',
      type: 'text',
      label: 'Code APE',
    },
    {
      name: 'activityStart',
      type: 'text',
      label: "Début d'activité",
      admin: { description: 'Ex : novembre 2019' },
    },
    {
      name: 'publicationDirector',
      type: 'text',
      label: 'Directeur de la publication',
    },
    {
      name: 'insurance',
      type: 'group',
      label: 'Assurance décennale et RC professionnelle',
      fields: [
        { name: 'insurer', type: 'text', label: 'Assureur' },
        { name: 'policyNumber', type: 'text', label: 'Numéro de police' },
      ],
    },
    {
      name: 'telephone',
      type: 'text',
      required: true,
      admin: {
        description: 'Format international, ex: +33612345678 (utilisé pour les liens tel:).',
      },
    },
    {
      name: 'whatsapp',
      type: 'text',
      label: 'WhatsApp',
      admin: { description: 'Format international, ex: +33612345678. Vide = lien masqué.' },
    },
    {
      name: 'serviceArea',
      type: 'text',
      label: "Zone d'intervention",
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'address',
      type: 'group',
      fields: [
        {
          name: 'street',
          type: 'text',
          required: true,
        },
        {
          name: 'postalCode',
          type: 'text',
          required: true,
        },
        {
          name: 'city',
          type: 'text',
          required: true,
        },
        {
          name: 'country',
          type: 'text',
          required: true,
          defaultValue: 'FR',
        },
      ],
    },
    {
      name: 'hosting',
      type: 'group',
      label: 'Hébergement',
      admin: { description: "Affiché dans les Mentions Légales (article 6 LCEN : identité de l'hébergeur)." },
      fields: [
        {
          name: 'providerName',
          type: 'text',
          label: "Nom de l'hébergeur",
        },
        {
          name: 'providerAddress',
          type: 'text',
          label: "Adresse de l'hébergeur",
          admin: { description: 'Adresse complète du siège de l\'hébergeur, ex : 61 Lordou Vironos Street, 6023 Larnaca, Chypre.' },
        },
        {
          name: 'providerPhone',
          type: 'text',
          label: "Téléphone de l'hébergeur",
        },
        {
          name: 'deploymentTool',
          type: 'text',
          label: 'Outil de déploiement (optionnel)',
          admin: { description: "Information technique complémentaire, non exigée par la loi." },
        },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Réseaux sociaux',
      labels: { singular: 'Réseau social', plural: 'Réseaux sociaux' },
      admin: {
        description: 'Ajoutez, retirez ou réordonnez les réseaux sociaux affichés dans le pied de page.',
      },
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          defaultValue: 'instagram',
          options: [
            { label: 'Instagram', value: 'instagram' },
            { label: 'Facebook', value: 'facebook' },
            { label: 'Pinterest', value: 'pinterest' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'TikTok', value: 'tiktok' },
            { label: 'X (Twitter)', value: 'x' },
            { label: 'Autre', value: 'other' },
          ],
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'openingHours',
      type: 'array',
      label: 'Horaires d\'ouverture',
      labels: { singular: 'Horaire', plural: 'Horaires' },
      minRows: 1,
      admin: {
        description: 'Affichés sur la page Contact et dans le pied de page. Ajoutez une ligne par créneau (ex : bureaux, chantiers, période estivale...).',
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          defaultValue: 'Bureaux administratifs',
          admin: { description: 'Ex : Bureaux administratifs' },
        },
        {
          name: 'schedule',
          type: 'text',
          required: true,
          defaultValue: 'Lundi - Vendredi : 8h00 - 18h00',
          admin: { description: 'Ex : Lundi - Vendredi : 8h00 - 18h00' },
        },
        {
          name: 'note',
          type: 'text',
          defaultValue: 'Fermé le week-end et jours fériés.',
          admin: { description: 'Optionnel, ex : Fermé le week-end et jours fériés.' },
        },
      ],
      defaultValue: [
        {
          label: 'Bureaux administratifs',
          schedule: 'Lundi - Vendredi : 8h00 - 18h00',
          note: 'Fermé le week-end et jours fériés.',
        },
      ],
    },
    {
      name: 'activities',
      type: 'array',
      label: 'Activités (pied de page)',
      labels: { singular: 'Activité', plural: 'Activités' },
      fields: [
        { name: 'label', type: 'text', required: true },
        {
          name: 'href',
          type: 'text',
          required: true,
          admin: { description: 'Page liée, ex : /renovation-interieure' },
        },
      ],
    },
    {
      name: 'shopEnabled',
      type: 'checkbox',
      label: 'Afficher la boutique et le panier',
      defaultValue: false,
      admin: { description: "À cocher seulement quand de vrais produits sont publiés." },
    },
  ],
}
