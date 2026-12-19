import type { CollectionConfig } from 'payload'

export const Principles: CollectionConfig = {
  slug: 'principles',
  labels: { singular: 'Principle', plural: 'Principles (About page)' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'order'], group: 'Content' },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  defaultSort: 'order',
  fields: [
    { name: 'order', type: 'number', required: true, defaultValue: 100, admin: { position: 'sidebar' } },
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea', required: true },
  ],
}
