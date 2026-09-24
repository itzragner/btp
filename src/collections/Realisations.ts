import type { CollectionConfig } from 'payload'

export const Realisations: CollectionConfig = {
  slug: 'realisations',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'pole', 'location', 'year'],
  },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    {
      name: 'title',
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
            return data?.title
              ? data.title
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/(^-|-$)+/g, '')
              : undefined
          },
        ],
      },
    },
    {
      name: 'pole',
      type: 'select',
      required: true,
      options: [
        { label: 'Rénovation Intérieure', value: 'renovation' },
        { label: 'VRD & Aménagements Extérieurs', value: 'vrd' },
      ],
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      maxLength: 200,
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    {
      name: 'gallery',
      type: 'relationship',
      relationTo: 'media',
      hasMany: true,
      required: true,
      minRows: 1,
    },
    {
      name: 'location',
      type: 'text',
      required: true,
    },
    {
      name: 'year',
      type: 'number',
      required: true,
      min: 2019,
    },
    {
      name: 'client',
      type: 'text',
      required: true,
    },
  ],
}
