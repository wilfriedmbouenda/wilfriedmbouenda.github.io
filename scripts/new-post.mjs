#!/usr/bin/env node
// Creates a new article folder from a template.
//
//   npm run new-post -- "My title"
//   npm run new-post -- "My title" --category "Architecture" --tags "Compose,State"
//   npm run new-post -- "My title" --medium https://medium.com/@you/my-title-123 [--publication "ProAndroidDev"] [--also]
//
// --medium   the article was first published elsewhere; fills the `origin` block.
// --also     (with --medium) the article was written here first and copied there, so it is not the "first" home.
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const flags = {};
const words = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a.startsWith('--')) {
    const k = a.slice(2);
    if (['also'].includes(k)) flags[k] = true;
    else flags[k] = args[++i];
  } else words.push(a);
}
const title = words.join(' ').trim();
if (!title) {
  console.error('Usage: npm run new-post -- "Article title" [--category X] [--tags "a,b"] [--medium URL] [--publication Name] [--also]');
  process.exit(1);
}

const slug = title
  .normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  .slice(0, 80).replace(/-+$/g, '');
if (!slug) { console.error('Could not make a URL slug from that title.'); process.exit(1); }

const dir = path.join('content', 'blog', slug);
if (existsSync(dir)) { console.error(`Already exists: ${dir}\nPick another title or delete that folder first.`); process.exit(1); }

if (flags.medium) {
  try { new URL(flags.medium); } catch { console.error('--medium must be a full URL, for example https://medium.com/@you/my-title-123'); process.exit(1); }
}

// Categories already in use, so you reuse them instead of inventing near-duplicates.
const existing = new Set();
try {
  for (const d of await readdir(path.join('content', 'blog'), { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    for (const f of ['index.md', 'index.mdx']) {
      const p = path.join('content', 'blog', d.name, f);
      if (existsSync(p)) {
        const m = (await readFile(p, 'utf8')).match(/^category:\s*"?(.+?)"?\s*$/m);
        if (m) existing.add(m[1]);
      }
    }
  }
} catch {}

const category = flags.category || 'Android';
const tags = (flags.tags || '').split(',').map((t) => t.trim()).filter(Boolean).map((t) => JSON.stringify(t)).join(', ');
const d = new Date();
const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const tpl = await readFile(path.join('templates', flags.medium ? 'post-from-medium.md' : 'post.md'), 'utf8');
const body = tpl
  .replaceAll('{{title}}', title.replace(/"/g, '\\"'))
  .replaceAll('{{date}}', date)
  .replaceAll('{{category}}', category.replace(/"/g, '\\"'))
  .replaceAll('{{tags}}', tags)
  .replaceAll('{{originUrl}}', flags.medium || '')
  .replaceAll('{{publication}}', flags.publication || '')
  .replaceAll('{{relation}}', flags.also ? 'also' : 'first');
// No publication given: drop that line rather than leave an empty value.
const out = flags.publication ? body : body.replace(/^ {2}publication: ""\n/m, '');

await mkdir(path.join(dir, 'images'), { recursive: true });
await writeFile(path.join(dir, 'images', '.gitkeep'), '');
const file = path.join(dir, 'index.md');
await writeFile(file, out);

console.log(`Created ${file}`);
console.log(`URL when published: /blog/${slug}/`);
if (existing.size) console.log(`Categories in use: ${[...existing].sort().join(', ')}`);
console.log('\nNext:');
console.log(`  1. Write the article in ${file} (every TODO must go before publishing)`);
console.log(`  2. Put the cover in ${dir}/images/cover.jpg and uncomment cover and coverAlt`);
console.log('  3. npm run dev   (drafts are visible in dev only)');
console.log(`  4. npm run publish-post -- ${slug}   (checks the post, then sets draft: false)`);
