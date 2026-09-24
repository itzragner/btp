import type { GlobalConfig } from 'payload'

/**
 * Coordonnées de l'entreprise, éditables depuis /admin (Globals → Coordonnées de l'entreprise).
 * Remplace les valeurs {{À VALIDER CLIENT}} qui étaient en dur dans le code — les defaultValue
 * ci-dessous reprennent exactement les placeholders actuels, donc rien ne change tant que
 * personne n'a encore modifié ces champs dans l'admin.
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
      defaultValue: 'Gestion Immobilière Consulting (GIC)',
    },
    {
      name: 'brandName',
      type: 'text',
      required: true,
      defaultValue: 'GIC BTP',
    },
    {
      name: 'telephone',
      type: 'text',
      required: true,
      defaultValue: '+33100000000',
      admin: {
        description: 'Format international, ex: +33100000000 (utilisé pour les liens tel:).',
      },
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      defaultValue: 'contact@gic-consulting.fr',
    },
    {
      name: 'address',
      type: 'group',
      fields: [
        {
          name: 'street',
          type: 'text',
          required: true,
          defaultValue: "123 Rue de l'Entreprise {{À VALIDER CLIENT}}",
        },
        {
          name: 'postalCode',
          type: 'text',
          required: true,
          defaultValue: '75000 {{À VALIDER CLIENT}}',
        },
        {
          name: 'city',
          type: 'text',
          required: true,
          defaultValue: 'Paris',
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
      defaultValue: [
        { platform: 'instagram', url: 'https://www.instagram.com/gic_btp/' },
        { platform: 'facebook', url: 'https://www.facebook.com/gicbtp/' },
        { platform: 'pinterest', url: 'https://www.pinterest.com/gicbtp/' },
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
  ],
}
