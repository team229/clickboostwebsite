import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { sqliteD1Adapter } from '@payloadcms/db-d1-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import { CloudflareContext, getCloudflareContext } from '@opennextjs/cloudflare'
import { GetPlatformProxyOptions } from 'wrangler'

import { Users } from './collections/Users'
import { createMedia } from './collections/Media'
import { Posts } from './collections/Posts'
import { Services } from './collections/Services'
import { CaseStudies } from './collections/CaseStudies'
import { PricingPlans } from './collections/PricingPlans'
import { Comparisons } from './collections/Comparisons'
import { Faqs } from './collections/Faqs'
import { Principles } from './collections/Principles'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const isProduction = process.env.NODE_ENV === 'production'

const createLog =
  (level: string, fn: typeof console.log) => (objOrMsg: object | string, msg?: string) => {
    if (typeof objOrMsg === 'string') {
      fn(JSON.stringify({ level, msg: objOrMsg }))
    } else {
      fn(JSON.stringify({ level, ...objOrMsg, msg: msg ?? (objOrMsg as { msg?: string }).msg }))
    }
  }

const cloudflareLogger = {
  level: process.env.PAYLOAD_LOG_LEVEL || 'info',
  trace: createLog('trace', console.debug),
  debug: createLog('debug', console.debug),
  info: createLog('info', console.log),
  warn: createLog('warn', console.warn),
  error: createLog('error', console.error),
  fatal: createLog('fatal', console.error),
  silent: () => {},
} as never

const realpath = (value: string) => {
  try {
    return fs.existsSync(value) ? fs.realpathSync(value) : undefined
  } catch {
    return undefined
  }
}

const isCLI = process.argv.some((value) => {
  const resolved = realpath(value)
  if (!resolved) return false
  return (
    resolved.endsWith(path.join('payload', 'bin.js')) ||
    resolved.endsWith(path.join('next', 'dist', 'bin', 'next'))
  )
})

const cloudflare =
  isCLI || !isProduction
    ? await getCloudflareContextFromWrangler()
    : await getCloudflareContext({ async: true })

const env = cloudflare.env as unknown as {
  GITHUB_TOKEN?: string
  GITHUB_REPO?: string
  GITHUB_BRANCH?: string
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' — ClickBoost CMS',
    },
  },
  collections: [
    Posts,
    Services,
    CaseStudies,
    Faqs,
    Principles,
    createMedia(env),
    PricingPlans,
    Comparisons,
    Users,
  ],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  auth: { passwordHashIterations: 100000 },
  cors: [
    'https://www.clickboostmedia.com',
    'https://clickboostmediawebsiteprod.b-cdn.net',
    'http://localhost:3000',
  ],
  csrf: [
    'https://www.clickboostmedia.com',
    'https://clickboostmediawebsiteprod.b-cdn.net',
    'http://localhost:3000',
  ],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteD1Adapter({
    binding: cloudflare.env.D1,
  }),
  logger: isProduction ? (cloudflareLogger as never) : undefined,
})

// Adapted from the Payload Cloudflare D1 template: in development, bindings
// come from Wrangler's local proxy; in production (Workers) they come from
// the OpenNext Cloudflare context.
function getCloudflareContextFromWrangler(): Promise<CloudflareContext> {
  return import(/* webpackIgnore: true */ `${'__wrangler'.replaceAll('_', '')}`).then(({ getPlatformProxy }) =>
    getPlatformProxy({
      environment: process.env.CLOUDFLARE_ENV,
      remoteBindings: isProduction,
    } satisfies GetPlatformProxyOptions),
  ) as Promise<CloudflareContext>
}
