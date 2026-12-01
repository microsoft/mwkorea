import { getAllPosts } from '../lib/content';

export async function GET() {
  const posts = getAllPosts();
  const payload = posts.map((p) => ({
    u: p.url,
    t: p.title,
    e: p.excerpt.slice(0, 110),
    c: p.primaryCategory,
    a: p.author.name,
    d: p.dateStr,
    g: p.tags.slice(0, 5).join(' '),
  }));

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
