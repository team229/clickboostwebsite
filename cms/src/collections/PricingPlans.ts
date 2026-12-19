import type { CollectionConfig } from 'payload'

export const PricingPlans: CollectionConfig = {
  slug: 'pricing-plans',
  labels: { singular: 'Pricing plan', plural: 'Pricing plans' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'price', 'featured', 'order'], group: 'Pricing' },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  defaultSort: 'order',
  fields: [
    { name: 'order', type: 'number', required: true, defaultValue: 100, admin: { position: 'sidebar' } },
    { name: 'name', type: 'text', required: true },
    { name: 'was', type: 'text', required: true, label: 'Was price' },
    { name: 'price', type: 'text', required: true, label: 'Current price' },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    {
      name: 'features',
      type: 'array',
      required: true,
      labels: { singular: 'Feature', plural: 'Features' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
      ],
    },
  ],
}
