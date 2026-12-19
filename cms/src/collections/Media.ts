import path from 'path'
import type { CollectionConfig } from 'payload'
import { commitMediaFile, deleteMediaFile } from '../lib/github-media'

type MediaEnv = {
  GITHUB_TOKEN?: string
  GITHUB_REPO?: string
  GITHUB_BRANCH?: string
}

const PUBLIC_BASE = 'https://www.clickboostmedia.com/cms-media'

export const createMedia = (env: MediaEnv): CollectionConfig => ({
  slug: 'media',
  admin: {
    group: 'Content',
    description: 'Images are committed to the website repository and published to Bunny CDN.',
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  upload: {
    disableLocalStorage: true,
    crop: false,
    focalPoint: false,
    skipSafeFetch: true,
    mimeTypes: ['image/*'],
  },
  hooks: {
    beforeChange: [
      async ({ data, req }) => {
        const file = req.file
        if (!file?.data) return data
        const original = file.name || 'image'
        const ext = path.extname(original).toLowerCase() || (file.mimetype === 'image/png' ? '.png' : '.jpg')
        const base =
          original
            .slice(0, original.length - path.extname(original).length)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
            .slice(0, 60) || 'image'
        const filename = `${base}-${Date.now().toString(36)}${ext}`
        await commitMediaFile(
          env,
          `public/cms-media/${filename}`,
          new Uint8Array(file.data),
          `content: upload media ${filename} [payload]`,
        )
        file.name = filename
        data.filename = filename
        return data
      },
    ],
    afterDelete: [
      async ({ doc }) => {
        if (doc?.filename) {
          await deleteMediaFile(env, `public/cms-media/${doc.filename}`, `content: delete media ${doc.filename} [payload]`)
        }
      },
    ],
    afterRead: [
      ({ doc }) => {
        if (!doc?.filename) return doc
        const url = `${PUBLIC_BASE}/${doc.filename}`
        return { ...doc, url, thumbnailURL: url }
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      label: 'Alt text',
    },
    {
      name: 'caption',
      type: 'text',
    },
  ],
})
