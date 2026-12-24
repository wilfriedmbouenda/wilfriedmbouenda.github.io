#!/usr/bin/env node
// Gives each imported Medium post a real category and tidy tags (instead of "Archive").
// Safe to re-run. Usage:  node scripts/set-categories.mjs
import { readFile, writeFile } from 'node:fs/promises';
const MAP = {
  '10-shortcuts-to-boost-your-android-development': ['Tools & workflow', ['Android Studio', 'Productivity', 'Shortcuts']],
  'android-m-v-p-survival-guide': ['Architecture', ['MVP', 'Architecture', 'Android']],
  'applying-android-architecture-component-to-your-next-android-project': ['Architecture', ['Architecture Components', 'Lifecycle', 'Android']],
  'detekt-explained-enhance-kotlin-projects-with-static-analysis-part-1': ['Code quality', ['detekt', 'Kotlin', 'Static analysis']],
  'documenting-my-android-adventure': ['Personal brand', ['Career story', 'Community', 'Android']],
  'droidcon-tunisia-youth-innovation-passion': ['Community', ['Droidcon', 'Tunisia', 'Conference']],
  'explain-like-i-m-5-flutter': ['Flutter', ['Flutter', 'Dart', 'Mobile']],
  'how-to-customize-the-title-view-in-the-verticalgridfragment-android-tv': ['Android TV', ['Android TV', 'Leanback', 'UI']],
  'how-to-refresh-the-android-tv-browsefragment': ['Android TV', ['Android TV', 'Leanback', 'BrowseFragment']],
  'how-to-sketch-an-android-app': ['Tools & workflow', ['App design', 'Sketching', 'UX']],
  'instagram-authentication-with-flutter': ['Flutter', ['Flutter', 'Authentication', 'MVP']],
  'personal-branding-101-for-developers-part-1': ['Personal brand', ['Personal branding', 'Twitter', 'Career']],
  'personal-branding-101-for-developers-part-2': ['Personal brand', ['Personal branding', 'LinkedIn', 'Career']],
  'which-library-and-backend-do-you-need-for-your-next-android-app': ['Tools & workflow', ['Libraries', 'Backend', 'Android']],
  'an-introduction-to-flutter': ['Flutter', ['Flutter', 'Dart', 'Mobile']],
};
for (const [slug, [category, tags]] of Object.entries(MAP)) {
  const file = `content/blog/${slug}/index.md`;
  let t;
  try { t = await readFile(file, 'utf8'); } catch { console.log(`skip (not found): ${slug}`); continue; }
  t = t.replace(/^category:.*$/m, `category: ${JSON.stringify(category)}`).replace(/^tags:.*$/m, `tags: ${JSON.stringify(tags)}`);
  await writeFile(file, t);
  console.log(`${category.padEnd(18)} ${slug}`);
}
