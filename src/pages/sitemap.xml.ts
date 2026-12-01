import { getAllPosts, getStaticPages, getWeeklyIssues, SITE_URL, withBase } from '../lib/content';

function escapeXml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export async function GET() {
  const posts = getAllPosts();
  const weeks = getWeeklyIssues(posts);
  const pages = getStaticPages().filter((p) => !p.isHidden);

  const staticRoutes = [
    '/',
    '/weekly/',
    '/portal/',
    '/monthly/',
    '/archive/',
    '/posts/',
    '/series/',
    '/authors/',
    '/categories/',
    '/tags/',
  ];

  const urls: Array<{ loc: string; lastmod?: string }> = [
    ...staticRoutes.map((r) => ({ loc: `${SITE_URL}${withBase(r)}` })),
    ...weeks.map((w) => ({ loc: `${SITE_URL}${w.url}`, lastmod: w.posts[0]?.isoDate })),
    ...pages.map((p) => ({ loc: `${SITE_URL}${p.url}` })),
    ...posts.map((p) => ({ loc: `${SITE_URL}${p.url}`, lastmod: p.isoDate })),
  ];

  const body = urls
    .map(
      (u) =>
        `  <url><loc>${escapeXml(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
