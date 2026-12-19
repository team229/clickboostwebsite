import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Service', plural: 'Services' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'order'],
    group: 'Content',
    description: 'Service pages render from this collection; the order controls menu and listing order.',
    preview: (doc) => (doc?.slug ? `https://www.clickboostmedia.com/${doc.slug}/` : null),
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
    { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { position: 'sidebar' } },
    { name: 'title', type: 'text', required: true },
    { name: 'navLabel', type: 'text', required: true },
    { name: 'tags', type: 'text', required: true, admin: { description: 'Short line shown under the title, e.g. "SEO · AEO · GEO · Local search".' } },
    { name: 'tagline', type: 'text', required: true },
    { name: 'intro', type: 'textarea', required: true },
    { name: 'items', type: 'array', required: true, labels: { singular: 'Item', plural: 'Items' }, fields: [{ name: 'text', type: 'text', required: true }] },
    {
      name: 'sections',
      type: 'array',
      labels: { singular: 'Section', plural: 'Sections' },
      fields: [
        { name: 'eyebrow', type: 'text', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea' },
        { name: 'bullets', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
      ],
    },
    {
      name: 'compare',
      type: 'group',
      label: 'Comparison table (optional)',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'lead', type: 'textarea' },
        { name: 'head', type: 'array', labels: { singular: 'Column heading', plural: 'Column headings' }, fields: [{ name: 'text', type: 'text' }] },
        {
          name: 'rows',
          type: 'array',
          labels: { singular: 'Row', plural: 'Rows' },
          fields: [{ name: 'cells', type: 'array', fields: [{ name: 'text', type: 'text' }] }],
        },
      ],
    },
    {
      name: 'steps',
      type: 'array',
      labels: { singular: 'Step', plural: 'Steps' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
      ],
    },
    {
      name: 'faqs',
      type: 'array',
      labels: { singular: 'FAQ', plural: 'FAQs' },
      fields: [
        { name: 'q', type: 'text', required: true, label: 'Question' },
        { name: 'a', type: 'textarea', required: true, label: 'Answer' },
      ],
    },
    { name: 'image', type: 'text', required: true, admin: { description: 'Path or URL of the service image, e.g. /assets/services/seo-and-ai-search.jpg' } },
    { name: 'alt', type: 'text', required: true, label: 'Image alt text' },
    { name: 'position', type: 'text', admin: { description: 'Image object-position, e.g. 30% 70% or center.' } },
    { name: 'metaTitle', type: 'text', required: true, label: 'SEO title' },
    { name: 'metaDescription', type: 'textarea', required: true, label: 'SEO description' },
  ],
}
