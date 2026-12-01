import { getAllPosts, SITE_URL, withBase } from '../lib/content';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const posts = getAllPosts().slice(0, 50);
  const updated = posts[0]?.isoDate || new Date().toISOString();
  const feedUrl = `${SITE_URL}${withBase('/feed.xml')}`;
  const siteHome = `${SITE_URL}${withBase('/')}`;

  const entries = posts
    .map(
      (p) => `  <entry>
    <title>${escapeXml(p.title)}</title>
    <link href="${escapeXml(`${SITE_URL}${p.url}`)}" rel="alternate" type="text/html" />
    <id>${escapeXml(`${SITE_URL}${p.url}`)}</id>
    <published>${p.isoDate}</published>
    <updated>${p.isoDate}</updated>
    <author><name>${escapeXml(p.author.name)}</name></author>
    <summary type="text">${escapeXml(p.excerpt)}</summary>
  </entry>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>ModernWork Korea · 주간 코파일럿</title>
  <subtitle>한국마이크로소프트 모던워크 전문가 팀이 전하는 AI &amp; Modern Work 웹진</subtitle>
  <link href="${escapeXml(feedUrl)}" rel="self" type="application/atom+xml" />
  <link href="${escapeXml(siteHome)}" rel="alternate" type="text/html" />
  <id>${escapeXml(siteHome)}</id>
  <updated>${updated}</updated>
${entries}
</feed>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
