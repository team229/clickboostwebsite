import type { CollectionConfig } from 'payload'

export const Comparisons: CollectionConfig = {
  slug: 'comparisons',
  labels: { singular: 'Comparison table', plural: 'Comparison tables' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'order'],
    group: 'Pricing',
    description: 'Tables on /pricing/. Each row has a feature and one cell for Basic, Silver, Gold and Premium.',
  },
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
    { name: 'columns', type: 'array', required: true, minRows: 4, maxRows: 4, labels: { singular: 'Column', plural: 'Column headings' }, fields: [{ name: 'text', type: 'text', required: true }] },
    {
      name: 'rows',
      type: 'array',
      required: true,
      labels: { singular: 'Row', plural: 'Rows' },
      fields: [
        { name: 'feature', type: 'text', required: true },
        { name: 'basic', type: 'text', required: true },
        { name: 'silver', type: 'text', required: true },
        { name: 'gold', type: 'text', required: true },
        { name: 'premium', type: 'text', required: true },
      ],
    },
  ],
}
