#!/usr/bin/env node
/**
 * Moves every remote image the site depends on into /public/images so the site
 * no longer relies on the Lovable CDN or the old WordPress uploads on yr-d.com.
 *
 *   node scripts/localize-images.mjs          # download + rewrite references
 *   node scripts/localize-images.mjs --check  # list what is still remote
 *
 * - src/assets/*.asset.json  → downloads `url`, rewrites it to /images/<file>
 * - https://yr-d.com/wp-content/uploads/... in src/**  → /images/wp/<yyyy>/<mm>/<file>
 * Safe to re-run: files already on disk are skipped.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const PUBLIC = join(ROOT, "public");
const CHECK = process.argv.includes("--check");
const WP_RE = /https:\/\/yr-d\.com\/wp-content\/uploads\/([^"'`\s)]+)/g;

const walk = (d) =>
  readdirSync(d).flatMap((n) => {
    const p = join(d, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

async function download(url, dest) {
  if (existsSync(dest)) return true;
  if (CHECK) return false;
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`✗ ${res.status} ${url}`);
    return false;
  }
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${url}`);
  return true;
}

let remote = 0;

// 1. Lovable-hosted asset manifests
for (const f of walk(join(ROOT, "src/assets")).filter((f) => f.endsWith(".asset.json"))) {
  const meta = JSON.parse(readFileSync(f, "utf8"));
  if (!/^https?:/.test(meta.url)) continue;
  const local = `/images/${meta.original_filename}`;
  if (await download(meta.url, join(PUBLIC, local))) {
    if (!CHECK) writeFileSync(f, JSON.stringify({ ...meta, url: local }, null, 2) + "\n");
  } else remote++;
}

// 2. WordPress uploads referenced in source
for (const f of walk(join(ROOT, "src")).filter((f) => /\.(tsx?|css)$/.test(f))) {
  const src = readFileSync(f, "utf8");
  const urls = [...new Set([...src.matchAll(WP_RE)].map((m) => m[0]))];
  if (!urls.length) continue;
  let out = src;
  for (const url of urls) {
    const local = `/images/wp/${url.replace(WP_RE, "$1")}`;
    if (await download(url, join(PUBLIC, local))) out = out.split(url).join(local);
    else remote++;
  }
  if (!CHECK && out !== src) writeFileSync(f, out);
}

console.log(remote ? `${remote} image(s) still remote.` : "All images are local.");
process.exitCode = CHECK && remote ? 1 : 0;
