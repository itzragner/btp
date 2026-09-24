import type { CollectionConfig } from 'payload'

export const JobOffers: CollectionConfig = {
  slug: 'job-offers',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'contract', 'location', 'status'],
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
      name: 'contract',
      type: 'text',
      required: true,
      admin: {
        description: 'Ex : CDI, CDI / Intérim, Intérim, Alternance...',
      },
    },
    {
      name: 'location',
      type: 'text',
      required: true,
    },
    {
      name: 'experience',
      type: 'text',
      required: true,
      admin: {
        description: 'Ex : 3+ ans',
      },
    },
    {
      name: 'trade',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'requirements',
      type: 'array',
      required: true,
      minRows: 1,
      labels: {
        singular: 'Prérequis',
        plural: 'Prérequis',
      },
      fields: [
        {
          name: 'requirement',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
