import { site } from '../config/site';
import type { Post } from './posts';

/** Absolute URL for an internal path such as "/blog/". */
export function absolute(path: string, siteUrl: URL | string | undefined): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return new URL(`${base}${path.startsWith('/') ? path : `/${path}`}`, siteUrl).href;
}

/**
 * Canonical rule (decided in Phase 7, option 1):
 *  - origin.relation "first": the article started on Medium (or another platform), so that copy is canonical.
 *  - anything else (no origin, or relation "also"): it started here, so this site is canonical.
 */
export function postCanonical(post: Post, siteUrl: URL | string | undefined): { href: string; external: boolean } {
  const o = post.data.origin;
  if (o && o.relation === 'first') return { href: o.url, external: true };
  return { href: absolute(`/blog/${post.id}/`, siteUrl), external: false };
}

/** Person data shared by the homepage, About page and every article. */
export function personLd(siteUrl: URL | string | undefined) {
  return {
    '@type': 'Person',
    '@id': absolute('/#person', siteUrl),
    name: site.author.name,
    jobTitle: site.headline,
    url: absolute('/', siteUrl),
    sameAs: [...site.social.map((s) => s.url), site.medium].filter(Boolean),
  };
}

export function ldScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
