/** Extract a YouTube video id from watch, youtu.be, embed or shorts URLs. Returns undefined for anything else. */
export function youtubeId(link?: string): string | undefined {
  if (!link) return undefined;
  try {
    const u = new URL(link);
    const host = u.hostname.replace(/^www\./, '');
    let id: string | null | undefined;
    if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
    else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      id = u.searchParams.get('v') ?? (/^\/(embed|shorts|live)\//.test(u.pathname) ? u.pathname.split('/')[2] : undefined);
    }
    return id && /^[\w-]{11}$/.test(id) ? id : undefined;
  } catch {
    return undefined;
  }
}
