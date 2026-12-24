#!/usr/bin/env node
// Checks a post and publishes it (or sends it back to draft).
//
//   npm run publish-post -- <slug>            check, then set draft: false
//   npm run publish-post -- <slug> --today    also set pubDate to today
//   npm run publish-post -- <slug> --check    only check, change nothing
//   npm run publish-post -- <slug> --undo     set draft: true again
//   npm run publish-post -- --all             publish every draft that passes the checks, list the rest
//   npm run publish-post -- --all --check     only report which drafts would pass
//   --decorative-covers                       for a cover with no coverAlt line, write coverAlt: "" (decorative on purpose)
//
// Publishing only edits files. Nothing goes online until you commit and push to main.
import { readFile, writeFile, access, readdir } from 'node:fs/promises';
import path from 'node:path';

const args = process.argv.slice(2);
const slugArg = args.find((a) => !a.startsWith('--'));
const has = (f) => args.includes(`--${f}`);
if (!slugArg && !has('all')) {
  console.error('Usage: npm run publish-post -- <slug> [--today] [--check] [--undo]\n       npm run publish-post -- --all [--check] [--today] [--decorative-covers]');
  process.exit(1);
}

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

async function findFile(slug) {
  for (const f of ['index.md', 'index.mdx']) {
    const p = path.join('content', 'blog', slug, f);
    try { await access(p); return p; } catch {}
  }
  return null;
}

// Returns { ok, file, text, problems, warnings, isDraft }
async function inspect(slug) {
  const file = await findFile(slug);
  if (!file) return { missing: true };
  let text = await readFile(file, 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!fm) return { file, problems: ['This file has no frontmatter block at the top.'], warnings: [], text, isDraft: true };
  const front = fm[1];
  const body = text.slice(fm[0].length);
  const get = (k) => (front.match(new RegExp(`^${k}:\\s*(.*)$`, 'm')) || [])[1]?.trim().replace(/^"|"$/g, '');
  const problems = [];
  const warnings = [];
  const liveFront = front.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n'); // ignore commented-out lines
  if (/TODO/.test(liveFront) || /TODO/.test(body)) problems.push('There is still a TODO in the file. Replace or delete every one.');
  if (/\[\[GIST:|\(IMG:/.test(body)) problems.push('Unconverted image or gist markers are left. Run: node scripts/import-assets.mjs');
  const desc = get('description') || '';
  if (desc.length < 50) problems.push(`The description is too short (${desc.length} characters). Aim for 80 to 160.`);
  if (desc.length > 200) warnings.push(`The description is long (${desc.length} characters). Search results cut it near 160.`);
  const title = get('title') || '';
  if (title.length > 70) warnings.push(`The title is ${title.length} characters. Search results cut it near 60 to 70.`);
  if (!get('category')) problems.push('The category is empty.');
  if (!/^tags:\s*\[.+\]/m.test(front)) warnings.push('No tags set.');
  const hasCover = /^cover:/m.test(liveFront);
  const needsAlt = hasCover && !/^coverAlt:/m.test(liveFront);
  if (hasCover) {
    if (needsAlt && !has('decorative-covers')) problems.push('The cover has no coverAlt line. Describe the image in one sentence (or run with --decorative-covers to mark it decorative).');
    if (!needsAlt && !get('coverAlt')) warnings.push('coverAlt is empty, so the cover is treated as decorative. A short description is better.');
  } else warnings.push('No cover. The site will draw a generated shape instead.');
  const noAlt = [...body.matchAll(/!\[([^\]]*)\]\(/g)].filter((m) => !m[1].trim()).length;
  if (noAlt) warnings.push(`${noAlt} image(s) in the text have no alt text.`);
  if (/^origin:/m.test(liveFront) && !/^\s+url:\s*https?:/m.test(liveFront)) problems.push('The origin block has no url.');
  const isDraft = !/^draft:\s*false\s*$/m.test(front);
  return { file, text, problems, warnings, isDraft, needsAlt };
}

function setLine(text, k, v) {
  const re = new RegExp(`^${k}:.*$`, 'm');
  return re.test(text) ? text.replace(re, `${k}: ${v}`) : text.replace(/^---\n/, `---\n${k}: ${v}\n`);
}

async function publish(slug, info) {
  let text = info.text;
  if (info.needsAlt && has('decorative-covers')) text = text.replace(/^(cover:.*)$/m, '$1\ncoverAlt: ""');
  text = setLine(text, 'draft', 'false');
  if (has('today')) text = setLine(text, 'pubDate', today());
  await writeFile(info.file, text);
}

if (has('all')) {
  const dirs = (await readdir(path.join('content', 'blog'), { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();
  let done = 0, blocked = 0, already = 0;
  for (const slug of dirs) {
    const info = await inspect(slug);
    if (info.missing) continue;
    if (!info.isDraft) { already++; continue; }
    if (info.problems.length) {
      blocked++;
      console.log(`BLOCKED  ${slug}`);
      for (const p of info.problems) console.log(`           ${p}`);
      continue;
    }
    if (!has('check')) await publish(slug, info);
    done++;
    console.log(`${has('check') ? 'would publish' : 'published    '} ${slug}`);
    for (const w of info.warnings) console.log(`           warning: ${w}`);
  }
  console.log(`\n${has('check') ? 'Would publish' : 'Published'}: ${done}. Blocked: ${blocked}. Already published: ${already}.`);
  process.exit(blocked ? 1 : 0);
}

const info = await inspect(slugArg);
if (info.missing) { console.error(`No post found at content/blog/${slugArg}/. Check the folder name.`); process.exit(1); }

if (has('undo')) {
  await writeFile(info.file, setLine(info.text, 'draft', 'true'));
  console.log(`${slugArg} is a draft again (visible in dev only).`);
  process.exit(0);
}

for (const w of info.warnings) console.log(`warning: ${w}`);
for (const p of info.problems) console.log(`PROBLEM: ${p}`);
if (info.problems.length) { console.log('\nNot published.'); process.exit(1); }
if (has('check')) { console.log('Checks passed. Nothing changed.'); process.exit(0); }
await publish(slugArg, info);
console.log(`Published: ${slugArg} (draft: false). It goes online when you commit and push to main.`);
