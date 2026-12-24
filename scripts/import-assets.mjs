#!/usr/bin/env node
// Downloads the images and GitHub gists that the Medium import left as markers.
//   ![](IMG:https://cdn-images-1.medium.com/...)   ->  ![alt](./images/01.jpg)   (file saved next to the post)
//   [[GIST: https://gist.github.com/user/<id>.js]] ->  a fenced code block with the gist content
// Safe to re-run: finished markers are gone, files are never overwritten, nothing is deleted.
// Usage:  node scripts/import-assets.mjs [content/blog/<slug> ...]      (no argument = every post)
import { readdir, readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = 'content/blog';
const GIST_API = process.env.GIST_API ?? 'https://api.github.com/gists';
const LANG = { kt: 'kotlin', java: 'java', xml: 'xml', gradle: 'groovy', json: 'json', yml: 'yaml', yaml: 'yaml', sh: 'bash', dart: 'dart', js: 'javascript', md: 'markdown', swift: 'swift' };
const EXT = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/gif': '.gif', 'image/webp': '.webp', 'image/svg+xml': '.svg' };
const exists = (p) => access(p).then(() => true, () => false);
const report = [];

async function get(url, opts = {}) {
  const res = await fetch(url, { headers: { 'user-agent': 'import-assets', accept: '*/*', ...(process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) }, ...opts });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res;
}

async function doPost(slug) {
  const file = join(ROOT, slug, 'index.md');
  let md = await readFile(file, 'utf8');
  const log = (kind, what, ok, note = '') => report.push({ slug, kind, what, ok, note });

  // images: sequential numbering continues after files already saved
  const dir = join(ROOT, slug, 'images');
  let n = (await exists(dir)) ? (await readdir(dir)).length : 0;
  const imgRe = /!\[([^\]]*)\]\(IMG:([^)\s]+)[^)]*\)/g;
  for (const m of [...md.matchAll(imgRe)]) {
    const [whole, alt, url] = m;
    try {
      const res = await get(url);
      const type = (res.headers.get('content-type') ?? '').split(';')[0];
      const ext = EXT[type] ?? (extname(new URL(url).pathname) || '.jpg');
      n += 1;
      const name = `${String(n).padStart(2, '0')}${ext}`;
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, name), Buffer.from(await res.arrayBuffer()));
      md = md.replace(whole, `![${alt}](./images/${name})`);
      log('image', url, true, name);
    } catch (e) { log('image', url, false, e.message); }
  }

  // gists
  const gistRe = /\[\[GIST: ([^\]]+)\]\]/g;
  for (const m of [...md.matchAll(gistRe)]) {
    const [whole, url] = m;
    try {
      const id = url.split('/').pop().replace(/\.(js|json)$/, '').split('?')[0];
      const gist = await (await get(`${GIST_API}/${id}`)).json();
      const blocks = Object.values(gist.files).map((f) => {
        const lang = LANG[(f.filename.split('.').pop() ?? '').toLowerCase()] ?? f.language?.toLowerCase() ?? 'text';
        const fence = f.content.includes('```') ? '````' : '```';
        return `${fence}${lang} title="${f.filename}"\n${f.content.replace(/\n$/, '')}\n${fence}`;
      });
      md = md.replace(whole, blocks.join('\n\n'));
      log('gist', url, true, Object.keys(gist.files).join(', '));
    } catch (e) { log('gist', url, false, e.message); }
  }
  await writeFile(file, md);
}

const wanted = process.argv.slice(2).map((p) => p.split('/').filter(Boolean).pop());
const slugs = wanted.length ? wanted : (await readdir(ROOT, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name);
for (const s of slugs) await doPost(s);

const bad = report.filter((r) => !r.ok);
console.log(`${report.length - bad.length} downloaded, ${bad.length} failed`);
for (const b of bad) console.log(`  FAILED ${b.slug.slice(0, 40)} · ${b.kind} · ${b.what} · ${b.note}`);
await writeFile('import-assets-report.json', JSON.stringify(report, null, 2));
