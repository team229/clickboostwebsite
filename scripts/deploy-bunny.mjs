#!/usr/bin/env node
/**
 * Mirror the static export in `out/` to the Bunny Storage zone and purge the
 * pull zone cache. Used by the GitHub Actions deploy workflow after every push
 * to `main` (including commits saved from Sveltia CMS).
 *
 * Required environment:
 *   BUNNY_STORAGE_ZONE      storage zone name (e.g. clickboostmediawebsiteprod)
 *   BUNNY_STORAGE_PASSWORD  storage zone password
 *   BUNNY_PULL_ZONE_ID      pull zone id
 *   BUNNY_API_KEY           Bunny account API key (for cache purge)
 * Optional:
 *   BUNNY_STORAGE_ENDPOINT  default storage.bunnycdn.com
 */

import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve("out");
const zone = process.env.BUNNY_STORAGE_ZONE;
const endpoint = process.env.BUNNY_STORAGE_ENDPOINT || "storage.bunnycdn.com";
const password = process.env.BUNNY_STORAGE_PASSWORD;
const pullZoneId = process.env.BUNNY_PULL_ZONE_ID;
const apiKey = process.env.BUNNY_API_KEY;

for (const [name, value] of Object.entries({ BUNNY_STORAGE_ZONE: zone, BUNNY_STORAGE_PASSWORD: password, BUNNY_PULL_ZONE_ID: pullZoneId, BUNNY_API_KEY: apiKey })) {
  if (!value) {
    console.error(`Missing required environment variable: ${name}`);
    process.exit(1);
  }
}

const BASE = `https://${endpoint}/${zone}`;
const CONCURRENCY = 8;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".yml": "text/yaml; charset=utf-8",
  ".yaml": "text/yaml; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".pdf": "application/pdf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

async function walk(dir, prefix = "") {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...(await walk(path.join(dir, entry.name), rel)));
    else if (entry.isFile()) out.push(rel);
  }
  return out;
}

function request(url, options = {}, timeoutMs = 30000) {
  return fetch(url, { ...options, signal: AbortSignal.timeout(timeoutMs) });
}

async function withRetries(fn, label, attempts = 3) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
    }
  }
  throw new Error(`${label}: ${lastError?.message || lastError}`);
}

async function upload(rel) {
  const body = await fs.readFile(path.join(ROOT, rel));
  const type = MIME[path.extname(rel).toLowerCase()] || "application/octet-stream";
  const res = await request(`${BASE}/${rel}`, {
    method: "PUT",
    headers: { AccessKey: password, "Content-Type": type },
    body,
  });
  if (![200, 201].includes(res.status)) {
    throw new Error(`HTTP ${res.status} ${(await res.text()).slice(0, 120)}`);
  }
}

async function listRemote(prefix = "", files = []) {
  // Bunny lists the folder named in the URL path, not a `path` query parameter.
  const url = prefix ? `${BASE}/${prefix}/?list=true` : `${BASE}/?list=true`;
  const entries = await withRetries(async () => {
    const res = await request(url, { headers: { AccessKey: password } }, 30000);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error("unexpected response");
    return data;
  }, `list /${prefix}`);
  for (const entry of entries) {
    const rel = prefix ? `${prefix}/${entry.ObjectName}` : entry.ObjectName;
    if (entry.IsDirectory) await listRemote(rel, files);
    else files.push(rel);
  }
  return files;
}

async function deleteRemote(rel) {
  const res = await request(`${BASE}/${rel}`, { method: "DELETE", headers: { AccessKey: password } });
  if (![200, 204, 404].includes(res.status)) throw new Error(`HTTP ${res.status}`);
}

async function runPool(items, worker) {
  const queue = [...items];
  const results = { ok: 0, failed: [] };
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
      while (queue.length) {
        const item = queue.shift();
        try {
          await worker(item);
          results.ok += 1;
        } catch (error) {
          results.failed.push(`${item}: ${error.message}`);
        }
      }
    })
  );
  return results;
}

const local = (await walk(ROOT)).sort();
const localSet = new Set(local);
console.log(`Local files: ${local.length}`);

const uploads = await runPool(local, (rel) => withRetries(() => upload(rel), `upload ${rel}`));
console.log(`Uploaded: ${uploads.ok}/${local.length}, failed: ${uploads.failed.length}`);
for (const failure of uploads.failed.slice(0, 20)) console.error(`  ${failure}`);

let remote = [];
try {
  remote = await withRetries(() => listRemote(), "list remote");
} catch (error) {
  console.error(`Could not list remote files: ${error.message}`);
  process.exit(1);
}

const orphans = remote.filter((rel) => !localSet.has(rel));
console.log(`Remote files: ${remote.length}, orphans to delete: ${orphans.length}`);
const deletes = await runPool(orphans, (rel) => withRetries(() => deleteRemote(rel), `delete ${rel}`));
console.log(`Deleted: ${deletes.ok}/${orphans.length}, failed: ${deletes.failed.length}`);
for (const failure of deletes.failed.slice(0, 20)) console.error(`  ${failure}`);

await withRetries(async () => {
  const res = await request(`https://api.bunny.net/pullzone/${pullZoneId}/purgeCache`, {
    method: "POST",
    headers: { AccessKey: apiKey },
  });
  if (![200, 204].includes(res.status)) throw new Error(`HTTP ${res.status} ${(await res.text()).slice(0, 120)}`);
}, "purge cache");
console.log("Pull zone cache purged.");

if (uploads.failed.length || deletes.failed.length) {
  console.error("Deploy finished with failures.");
  process.exit(1);
}
console.log("Bunny deploy complete.");
process.exit(0);
