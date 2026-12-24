import type { APIRoute } from 'astro';
import { site as cfg } from '../config/site';
import { getPosts } from '../lib/posts';
import { absolute } from '../lib/seo';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const items = posts
    .map((p) => `    <item>
      <title>${esc(p.data.title)}</title>
      <link>${absolute(`/blog/${p.id}/`, site)}</link>
      <guid isPermaLink="true">${absolute(`/blog/${p.id}/`, site)}</guid>
      <pubDate>${p.data.pubDate.toUTCString()}</pubDate>
      <category>${esc(p.data.category)}</category>
      <description>${esc(p.data.description)}</description>
    </item>`)
    .join('\n');
  const latest = posts[0]?.data.pubDate ?? new Date();
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(cfg.name)}, writing</title>
    <link>${absolute('/blog/', site)}</link>
    <description>${esc(cfg.description)}</description>
    <language>en</language>
    <lastBuildDate>${latest.toUTCString()}</lastBuildDate>
    <atom:link href="${absolute('/rss.xml', site)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
