# SEO, how it works

## Canonical rule
Set by the `origin` block in each article:

| `origin.relation` | Meaning | Canonical link points to |
|---|---|---|
| `first` (default) | The article started on Medium or another platform | That original URL |
| `also` or no `origin` | The article started on this site | This site |

Consequence: for `first` articles search engines will usually show the Medium copy, and the copy on this site is mainly for readers who arrive from the homepage. Those articles are left out of `sitemap.xml` on purpose. To make an article count for this site, change its `relation` to `also` (only do this if the Medium copy links its canonical to this site).

## Generated files
- `/sitemap.xml`: pages, topics and articles whose canonical is this site. No fake `lastmod`.
- `/robots.txt`: allows everything, points to the sitemap.
- `/rss.xml`: every published article, linking to this site.
- Social preview: `public/og-default.png` (1200x630) by default; an article with a `cover` uses the cover cropped to 1200x630.
- Structured data (JSON-LD): Person and WebSite on the homepage, Person on About, BlogPosting on each article.

## After deploy (Phase 10)
Test the LinkedIn preview with the Post Inspector, and submit `sitemap.xml` in Google Search Console.
