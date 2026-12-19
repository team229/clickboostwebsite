import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: {
    group: 'Settings',
    description: 'Brand, contact details, service areas and the main navigation.',
  },
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Brand name' },
    { name: 'legalName', type: 'text', required: true, label: 'Legal name' },
    { name: 'url', type: 'text', required: true, label: 'Canonical site URL' },
    { name: 'phone', type: 'text', required: true, label: 'Phone (display)' },
    { name: 'phoneHref', type: 'text', required: true, label: 'Phone link (tel: URI)' },
    { name: 'email', type: 'text', required: true },
    {
      name: 'address',
      type: 'group',
      fields: [
        { name: 'street', type: 'text', required: true },
        { name: 'city', type: 'text', required: true },
        { name: 'region', type: 'text', required: true },
        { name: 'postalCode', type: 'text', required: true },
        { name: 'country', type: 'text', required: true },
      ],
    },
    { name: 'hours', type: 'text', required: true, label: 'Opening hours' },
    { name: 'markets', type: 'array', required: true, labels: { singular: 'Service area', plural: 'Service areas' }, fields: [{ name: 'name', type: 'text', required: true }] },
    {
      name: 'navigation',
      type: 'array',
      required: true,
      labels: { singular: 'Navigation item', plural: 'Main navigation' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
  ],
}
