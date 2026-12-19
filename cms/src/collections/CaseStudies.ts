import type { CollectionConfig } from 'payload'

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  labels: { singular: 'Case study', plural: 'Case studies' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'industry', 'order'], group: 'Content' },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  defaultSort: 'order',
  fields: [
    { name: 'order', type: 'number', required: true, defaultValue: 100, admin: { position: 'sidebar' } },
    { name: 'name', type: 'text', required: true, label: 'Client name' },
    { name: 'industry', type: 'text', required: true },
    { name: 'services', type: 'text', required: true, label: 'Services used' },
    {
      name: 'metrics',
      type: 'array',
      required: true,
      minRows: 1,
      labels: { singular: 'Metric', plural: 'Metrics' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
      ],
    },
  ],
}
