#!/usr/bin/env node
// Uses each article's first Medium image as its cover (the hero image of the old post).
// If that image sits at the very top of the article, it is removed from the body so it is not shown twice.
// Skips posts that already have a `cover:` line. Re-running is safe. Change a cover by editing `cover:` in the post.
// Usage:  node scripts/set-covers.mjs
import { readdir, readFile, writeFile } from 'node:fs/promises';

const ROOT = 'content/blog';
for (const d of await readdir(ROOT, { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  const file = `${ROOT}/${d.name}/index.md`;
  let t;
  try { t = await readFile(file, 'utf8'); } catch { continue; }
  const m = t.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) continue;
  let [, fm, body] = m;
  if (/^cover:/m.test(fm)) { console.log(`already has a cover: ${d.name}`); continue; }
  const img = body.match(/!\[[^\]]*\]\((\.\/images\/[^)\s]+)\)/);
  if (!img) { console.log(`no downloaded image: ${d.name}`); continue; }
  fm += `\ncover: ${JSON.stringify(img[1])}`;
  if (img.index < 700) {
    const esc = img[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    body = body.replace(new RegExp(`\\[?!\\[[^\\]]*\\]\\(${esc}\\)(\\]\\([^)]*\\))?\\n*`), '');
  }
  await writeFile(file, `---\n${fm}\n---\n${body}`);
  console.log(`cover ${img[1]}${img.index < 700 ? ' (moved out of the body)' : ''}: ${d.name}`);
}
