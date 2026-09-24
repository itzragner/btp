import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'price', 'stock', 'status'],
  },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (value) return value
            return data?.name
              ? data.name
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/(^-|-$)+/g, '')
              : undefined
          },
        ],
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      options: [
        { label: 'Brouillon', value: 'draft' },
        { label: 'Publié', value: 'published' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      required: true,
      maxLength: 200,
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
    },
    {
      name: 'images',
      type: 'relationship',
      relationTo: 'media',
      hasMany: true,
      required: true,
      minRows: 1,
    },
    {
      name: 'price',
      type: 'number',
      required: true,
      min: 0,
      admin: {
        description: 'Prix de base en centimes (ex : 1999 = 19,99 €).',
      },
    },
    {
      name: 'compareAtPrice',
      type: 'number',
      min: 0,
      admin: {
        description: 'Prix barré optionnel en centimes, pour afficher une promotion.',
      },
    },
    {
      name: 'sku',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Matériaux', value: 'materiaux' },
        { label: "Produits d'entretien", value: 'entretien' },
        { label: 'Décoration', value: 'decoration' },
        { label: 'Outillage', value: 'outillage' },
      ],
    },
    {
      name: 'weight',
      type: 'number',
      required: true,
      min: 0,
      admin: {
        description: 'Poids en kg, utilisé pour le calcul des frais de livraison.',
      },
    },
    {
      name: 'stock',
      type: 'number',
      required: true,
      min: 0,
      defaultValue: 0,
      admin: {
        description: "Stock global, utilisé si le produit n'a pas de variantes.",
      },
    },
    {
      name: 'variants',
      type: 'array',
      admin: {
        description:
          "Optionnel. Si renseigné, le client doit choisir une variante (ex: couleur, conditionnement) ; le stock et le prix de la variante prévalent sur les champs globaux.",
      },
      fields: [
        { name: 'label', type: 'text', required: true },
        {
          name: 'priceModifier',
          type: 'number',
          defaultValue: 0,
          admin: {
            description: 'Écart de prix en centimes par rapport au prix de base (peut être négatif).',
          },
        },
        { name: 'stock', type: 'number', required: true, min: 0, defaultValue: 0 },
      ],
    },
    {
      name: 'relatedRealisation',
      type: 'relationship',
      relationTo: 'realisations',
      admin: {
        description: 'Réalisation associée, pour illustrer ce produit en situation sur un chantier GIC.',
      },
    },
  ],
}
