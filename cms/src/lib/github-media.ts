/**
 * Media uploaded in Payload is committed to the website repository under
 * `public/cms-media/`. The site's GitHub Actions workflow then rebuilds and
 * publishes it to Bunny CDN, so the file is served from
 * https://www.clickboostmedia.com/cms-media/<filename>.
 */

type MediaEnv = {
  GITHUB_TOKEN?: string
  GITHUB_REPO?: string
  GITHUB_BRANCH?: string
}

type GhFileResponse = { sha?: string; message?: string }

const apiBase = (env: MediaEnv) => `https://api.github.com/repos/${env.GITHUB_REPO || 'team229/clickboostwebsite'}/contents`

const headers = (env: MediaEnv) => ({
  Authorization: `Bearer ${env.GITHUB_TOKEN || ''}`,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'Content-Type': 'application/json',
  'User-Agent': 'clickboost-cms',
})

async function getSha(env: MediaEnv, repoPath: string): Promise<string | undefined> {
  const res = await fetch(`${apiBase(env)}/${repoPath}?ref=${env.GITHUB_BRANCH || 'main'}`, {
    headers: headers(env),
  })
  if (res.status === 404) return undefined
  if (!res.ok) throw new Error(`GitHub lookup failed (${res.status}): ${(await res.text()).slice(0, 200)}`)
  const data = (await res.json()) as GhFileResponse
  return data.sha
}

export async function commitMediaFile(
  env: MediaEnv,
  repoPath: string,
  data: Uint8Array,
  message: string,
): Promise<void> {
  if (!env.GITHUB_TOKEN) throw new Error('Media storage is not configured: missing GITHUB_TOKEN secret')
  const sha = await getSha(env, repoPath)
  const res = await fetch(`${apiBase(env)}/${repoPath}`, {
    method: 'PUT',
    headers: headers(env),
    body: JSON.stringify({
      message,
      content: Buffer.from(data).toString('base64'),
      branch: env.GITHUB_BRANCH || 'main',
      ...(sha ? { sha } : {}),
    }),
  })
  if (!res.ok) throw new Error(`GitHub upload failed (${res.status}): ${(await res.text()).slice(0, 200)}`)
}

export async function deleteMediaFile(env: MediaEnv, repoPath: string, message: string): Promise<void> {
  if (!env.GITHUB_TOKEN) return
  const sha = await getSha(env, repoPath)
  if (!sha) return
  const res = await fetch(`${apiBase(env)}/${repoPath}`, {
    method: 'DELETE',
    headers: headers(env),
    body: JSON.stringify({ message, sha, branch: env.GITHUB_BRANCH || 'main' }),
  })
  if (!res.ok) throw new Error(`GitHub delete failed (${res.status}): ${(await res.text()).slice(0, 200)}`)
}
