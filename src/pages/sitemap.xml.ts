import type { APIRoute } from 'astro';
import { getPosts, getCategories } from '../lib/posts';
import { absolute, postCanonical } from '../lib/seo';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const day = (d: Date) => d.toISOString().slice(0, 10);

// Only URLs whose canonical is this site belong in the sitemap.
// Articles that started on Medium point their canonical elsewhere, so they are left out on purpose.
export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const entries: { loc: string; lastmod?: string }[] = [
    '/', '/blog/', '/about/', '/experience/', '/speaking/', '/newsletter/', '/contact/',
  ].map((p) => ({ loc: absolute(p, site) }));
  for (const c of getCategories(posts)) entries.push({ loc: absolute(`/blog/topic/${c.slug}/`, site) });
  for (const p of posts) {
    if (postCanonical(p, site).external) continue;
    entries.push({ loc: absolute(`/blog/${p.id}/`, site), lastmod: day(p.data.updatedDate ?? p.data.pubDate) });
  }
  const body = entries
    .map((e) => `  <url><loc>${esc(e.loc)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`)
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
