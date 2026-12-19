import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Blog post', plural: 'Blog posts' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'date', '_status'],
    group: 'Content',
    description: 'Posts appear on /blogs/, the homepage and in sitemap.xml after the site rebuilds.',
    preview: (doc) => (doc?.slug ? `https://www.clickboostmedia.com/blogs/${doc.slug}/` : null),
  },
  versions: { drafts: true, maxPerDoc: 20 },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { description: 'URL segment: /blogs/<slug>/ — lowercase letters, digits and hyphens.' },
      validate: (value: unknown) =>
        typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
          ? true
          : 'Use lowercase letters, digits and hyphens only.',
    },
    {
      name: 'category',
      type: 'text',
      required: true,
      defaultValue: 'Strategy & Measurement',
    },
    { name: 'excerpt', type: 'textarea', required: true, admin: { description: 'Card summary, standfirst and meta description.' } },
    { name: 'readTime', type: 'text', required: true, defaultValue: '5 min read', label: 'Reading time' },
    { name: 'date', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'yyyy-MM-dd' } } },
    { name: 'updated', type: 'date', admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'yyyy-MM-dd' } } },
    {
      name: 'cover',
      type: 'relationship',
      relationTo: 'media',
      admin: { description: 'Optional cover image. Leave empty to use the built-in artwork for this post.' },
    },
    {
      name: 'relatedServices',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'AI SEO optimization', value: 'ai-seo' },
        { label: 'PPC / paid media', value: 'ppc' },
        { label: 'Social media', value: 'social-media' },
        { label: 'Web development', value: 'web-development' },
        { label: 'App development', value: 'app-development' },
        { label: 'CRM development', value: 'crm-development' },
        { label: 'AI automation', value: 'ai-automation' },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        { name: 'metaTitle', type: 'text', admin: { description: 'Optional. Defaults to the post title.' } },
        { name: 'metaDescription', type: 'textarea', admin: { description: 'Optional. Defaults to the excerpt.' } },
      ],
    },
    {
      name: 'body',
      type: 'textarea',
      required: true,
      admin: {
        rows: 24,
        description: 'Markdown article body. Use "## " for section headings (H2) with the marker kept in front.',
        custom: { monospace: true } as never,
      },
    },
  ],
}
