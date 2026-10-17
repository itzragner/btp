import type { CollectionConfig } from 'payload'
import { markAsReadOnView } from './hooks/markAsRead'

export const Orders: CollectionConfig = {
  slug: 'orders',
  admin: {
    useAsTitle: 'orderNumber',
    // Lu/non-lu indiqué par le style du numéro de commande (TitleReadCell), comme les formulaires.
    defaultColumns: ['orderNumber', 'customerName', 'total', 'status', 'createdAt'],
  },
  hooks: {
    // Nouvelle commande = notification (cloche + tableau de bord) jusqu'à l'ouverture de sa fiche.
    afterRead: [markAsReadOnView('orders')],
  },
  access: {
    create: () => true, // Server Action publique (comme Leads)
    read: ({ req }) => !!req.user, // Réservé aux admins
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
      name: 'orderNumber',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        components: {
          Cell: '/src/components/admin/cells/TitleReadCell#TitleReadCell',
        },
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending_payment',
      options: [
        { label: 'En attente de paiement', value: 'pending_payment' },
        { label: 'Payée', value: 'paid' },
        { label: 'En préparation', value: 'processing' },
        { label: 'Expédiée', value: 'shipped' },
        { label: 'Livrée', value: 'delivered' },
        { label: 'Annulée', value: 'cancelled' },
        { label: 'Remboursée', value: 'refunded' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'customerName',
      type: 'text',
      required: true,
    },
    {
      name: 'customerEmail',
      type: 'email',
      required: true,
    },
    {
      name: 'customerPhone',
      type: 'text',
      required: true,
    },
    {
      name: 'shippingAddress',
      type: 'group',
      fields: [
        { name: 'street', type: 'text', required: true },
        { name: 'postalCode', type: 'text', required: true },
        { name: 'city', type: 'text', required: true },
        { name: 'country', type: 'text', required: true, defaultValue: 'FR' },
      ],
    },
    {
      name: 'billingSameAsShipping',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'billingAddress',
      type: 'group',
      admin: {
        condition: (data) => data?.billingSameAsShipping === false,
      },
      fields: [
        { name: 'street', type: 'text' },
        { name: 'postalCode', type: 'text' },
        { name: 'city', type: 'text' },
        { name: 'country', type: 'text', defaultValue: 'FR' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'product', type: 'relationship', relationTo: 'products', required: true },
        { name: 'productName', type: 'text', required: true },
        { name: 'variantLabel', type: 'text' },
        { name: 'quantity', type: 'number', required: true, min: 1 },
        {
          name: 'unitPrice',
          type: 'number',
          required: true,
          admin: { description: 'Prix unitaire en centimes, figé au moment de la commande.' },
        },
      ],
    },
    {
      name: 'subtotal',
      type: 'number',
      required: true,
      admin: { description: 'Sous-total en centimes.' },
    },
    {
      name: 'shippingCost',
      type: 'number',
      required: true,
      admin: { description: 'Frais de livraison en centimes.' },
    },
    {
      name: 'total',
      type: 'number',
      required: true,
      admin: { description: 'Total en centimes.' },
    },
    {
      name: 'stripeSessionId',
      type: 'text',
      admin: {
        description: 'Renseigné en Phase 7 (intégration Stripe).',
        position: 'sidebar',
      },
    },
    {
      name: 'stripePaymentIntentId',
      type: 'text',
      admin: {
        description: 'Renseigné en Phase 7 (intégration Stripe).',
        position: 'sidebar',
      },
    },
    {
      name: 'notes',
      type: 'textarea',
    },
  ],
}
