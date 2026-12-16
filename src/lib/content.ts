import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import yaml from 'js-yaml';
import { marked } from 'marked';

export interface Author {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  links?: Array<{ label: string; url: string }>;
  postCount?: number;
}

export interface TocHeading {
  depth: number;
  text: string;
  slug: string;
}

export interface HeaderAction {
  label: string;
  url: string;
}

export interface GalleryItem {
  url?: string;
  image_path?: string;
  alt?: string;
  title?: string;
}

export interface Post {
  id: string;
  relPathNoExt: string; // e.g., "2026/2026-06-09-CopilotStudioAgentWebtoon"
  slug: string; // decoded route path without leading/trailing slash
  url: string; // with SITE_BASE and proper URL encoding for hrefs
  canonicalPath: string; // without SITE_BASE, encoded, e.g. "/copilot/CopilotCopyWithSources/"
  filePath: string;
  title: string;
  date: Date;
  dateStr: string;
  isoDate: string;
  yearMonth: string; // "2026-11"
  weekKey: string; // "2026-W48"
  categories: string[];
  primaryCategory: string;
  tags: string[];
  excerpt: string;
  authorId: string;
  author: Author;
  thumbnail: string | null;
  hasRealImage: boolean;
  isMonthlyCopilot: boolean;
  isFeatured: boolean;
  isPick: boolean;
  monthlyTheme: 'agent' | 'education' | 'adoption' | 'security' | 'default';
  readingMinutes: number;
  rawBody: string;
  fullSessionUrl?: string;
  headerActions: HeaderAction[];
  gallery: GalleryItem[];
}

export interface StaticPage {
  slug: string; // e.g. "about" or "hidden/2026-build-updates"
  url: string;
  title: string;
  excerpt: string;
  rawBody: string;
  isHidden: boolean;
}

export interface WeeklyIssue {
  key: string; // "2026-W48"
  issueNo: number;
  year: number;
  week: number;
  title: string; // "2026년 11월 4주차"
  shortTitle: string; // "11월 4주차"
  dateRange: string; // "11.23 – 11.29"
  startDate: Date;
  endDate: Date;
  url: string;
  posts: Post[];
  cover: Post;
  picks: Post[];
  briefings: Post[];
  topicCounts: Array<{ label: string; tone: string; count: number }>;
  headlineSummary: string;
}

export interface MonthlyIssue {
  key: string;
  label: string;
  subtitle: string;
  posts: Post[];
}

export interface SeriesCollection {
  id: string;
  name: string;
  eyebrow: string;
  description: string;
  accent: string;
  posts: Post[];
}

export interface PortalItem {
  name: string;
  badge: string;
  tone: string;
  icon: string;
  owner: string;
  description: string;
  url: string;
  internal?: boolean;
}

export interface PortalGroup {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: PortalItem[];
}

export interface FamilySite {
  name: string;
  owner?: string;
  badge?: string;
  description?: string;
  url: string;
}

const ROOT_DIR = process.cwd();
const POSTS_DIR = path.join(ROOT_DIR, '_posts');
const PAGES_DIR = path.join(ROOT_DIR, '_pages');
const AUTHORS_FILE = path.join(ROOT_DIR, '_data/authors.yml');
const PORTAL_FILE = path.join(ROOT_DIR, '_data/portal.yml');
const FAMILY_SITES_FILE = path.join(ROOT_DIR, '_data/family_sites.yml');

export const SITE_URL = (process.env.SITE_URL || 'https://microsoft.github.io').replace(/\/+$/, '');
export const SITE_BASE = (process.env.SITE_BASE ?? '/mwkorea').replace(/\/+$/, '');

export function withBase(p: string): string {
  if (!p) return SITE_BASE ? `${SITE_BASE}/` : '/';
  if (p.startsWith('http://') || p.startsWith('https://') || p.startsWith('mailto:') || p.startsWith('#')) {
    return p;
  }
  const clean = p.startsWith('/') ? p : `/${p}`;
  if (!SITE_BASE) return clean;
  if (clean === SITE_BASE || clean.startsWith(`${SITE_BASE}/`)) return clean;
  return `${SITE_BASE}${clean}`;
}

export function encodeRoutePath(slug: string): string {
  return (
    '/' +
    slug
      .split('/')
      .filter(Boolean)
      .map((seg) => encodeURIComponent(seg))
      .join('/') +
    '/'
  );
}

const DEFAULT_AUTHOR: Author = {
  id: 'mwkorea',
  name: 'MW Korea 편집부',
  bio: '한국마이크로소프트 모던워크 전문가 팀이 전하는 AI & Modern Work 인사이트',
  avatar: withBase('/assets/images/Designer (14).jpeg'),
};

let cachedAuthors: Record<string, Author> | null = null;
let cachedPosts: Post[] | null = null;
let cachedWeeklyIssues: WeeklyIssue[] | null = null;
let cachedPortalGroups: PortalGroup[] | null = null;
let cachedFamilySites: FamilySite[] | null = null;
let cachedStaticPages: StaticPage[] | null = null;

function walkMarkdownFiles(dir: string): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdownFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(full);
    }
  }
  return results;
}

function normalizeAssetUrl(raw: string): string {
  let u = raw.trim().replace(/^["']|["']$/g, '');
  const liquidMatch = u.match(/\{\{\s*['"]([^'"]+)['"]\s*\|\s*relative_url\s*\}\}/);
  if (liquidMatch) {
    u = liquidMatch[1];
  }
  u = u.replace(/^\/mwkorea\//, '/');
  if (!u.startsWith('http://') && !u.startsWith('https://') && !u.startsWith('data:') && !u.startsWith('/')) {
    u = '/' + u;
  }
  return u;
}

function assetExists(urlPath: string): boolean {
  if (!urlPath || urlPath.startsWith('http://') || urlPath.startsWith('https://')) return false;
  const rel = urlPath.replace(/^\/+/, '');
  try {
    return fs.existsSync(path.join(ROOT_DIR, decodeURIComponent(rel)));
  } catch {
    return fs.existsSync(path.join(ROOT_DIR, rel));
  }
}

function extractFirstBodyImage(body: string): string | null {
  const candidates: string[] = [];
  for (const m of body.matchAll(/!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    candidates.push(m[1]);
  }
  for (const m of body.matchAll(/<img[^>]+src="([^"]+)"/gi)) {
    candidates.push(m[1]);
  }
  for (const m of body.matchAll(/<img[^>]+src='([^']+)'/gi)) {
    candidates.push(m[1]);
  }
  for (const raw of candidates) {
    const normalized = normalizeAssetUrl(raw);
    if (normalized.includes('Microsoft365-Copilot-KeyArt-Productivity-6K-01')) continue;
    if (normalized.startsWith('http://') || normalized.startsWith('https://') || assetExists(normalized)) {
      return withBase(normalized);
    }
  }
  return null;
}

function stripMarkdownToText(md: string): string {
  return md
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{\{[\s\S]*?\}\}/g, ' ')
    .replace(/\{%[\s\S]*?%\}/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_`|~-]{1,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseDateValue(val: unknown, filename: string): Date {
  if (val instanceof Date && !isNaN(val.getTime())) return val;
  if (typeof val === 'string' && val.trim()) {
    const cleaned = val.trim().replace(/\s+KST$/i, '+09:00').replace(/\s+UTC$/i, 'Z');
    const parsed = new Date(cleaned);
    if (!isNaN(parsed.getTime())) return parsed;
  }
  const fnMatch = filename.match(/^(\d{4}-\d{2}-\d{2})-/);
  if (fnMatch) {
    return new Date(`${fnMatch[1]}T09:00:00+09:00`);
  }
  return new Date('2025-01-01T00:00:00+09:00');
}

function toStringArray(val: unknown): string[] {
  if (!val) return [];
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val === 'string') {
    return val
      .split(/,/)
      .map((v) => v.trim())
      .filter(Boolean);
  }
  return [];
}

function getIsoWeekInfo(date: Date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  const monday = new Date(d);
  monday.setUTCDate(d.getUTCDate() - (dayNum - 1));
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);

  const thursday = new Date(monday);
  thursday.setUTCDate(monday.getUTCDate() + 3);
  const isoYear = thursday.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const weekNo = Math.ceil(((thursday.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);

  const monthNum = thursday.getUTCMonth() + 1;
  const weekOfMonth = Math.ceil(thursday.getUTCDate() / 7);
  const fmt = (dt: Date) =>
    `${String(dt.getUTCMonth() + 1).padStart(2, '0')}.${String(dt.getUTCDate()).padStart(2, '0')}`;

  const key = `${isoYear}-W${String(weekNo).padStart(2, '0')}`;
  return {
    key,
    year: isoYear,
    week: weekNo,
    monday,
    sunday,
    title: `${thursday.getUTCFullYear()}년 ${monthNum}월 ${weekOfMonth}주차`,
    shortTitle: `${monthNum}월 ${weekOfMonth}주차`,
    dateRange: `${fmt(monday)} – ${fmt(sunday)}`,
  };
}

export function getAuthors(): Record<string, Author> {
  if (cachedAuthors) return cachedAuthors;
  const map: Record<string, Author> = {};
  if (fs.existsSync(AUTHORS_FILE)) {
    const raw = fs.readFileSync(AUTHORS_FILE, 'utf-8').replace(/^\uFEFF/, '');
    const parsed = (yaml.load(raw) as Record<string, any>) || {};
    for (const [key, val] of Object.entries(parsed)) {
      if (!val || typeof val !== 'object') continue;
      const avatar = val.avatar ? normalizeAssetUrl(String(val.avatar)) : '/assets/images/avatars/bio-photo.jpg';
      map[key] = {
        id: key,
        name: String(val.name || key),
        bio: String(val.bio || 'Microsoft Modern Work Specialist').replace(/<[^>]+>/g, ' ').trim(),
        avatar: withBase(assetExists(avatar) ? avatar : '/assets/images/avatars/bio-photo.jpg'),
        links: Array.isArray(val.links)
          ? val.links
              .filter((l: any) => l && l.url)
              .map((l: any) => ({ label: String(l.label || 'Link'), url: String(l.url) }))
          : [],
      };
    }
  }
  cachedAuthors = map;
  return map;
}

export function getAllPosts(): Post[] {
  if (cachedPosts) return cachedPosts;
  const authors = getAuthors();
  const files = walkMarkdownFiles(POSTS_DIR);
  const usedSlugs = new Set<string>();
  const posts: Post[] = [];

  for (const filePath of files) {
    try {
      const raw = fs.readFileSync(filePath, 'utf-8').replace(/^\uFEFF/, '');
      const parsed = matter(raw);
      const data = parsed.data || {};
      if (data.published === false) continue;

      const body = parsed.content || '';
      const baseName = path.basename(filePath, '.md');
      const postSlugPart = baseName.replace(/^\d{4}-\d{2}-\d{2}-/, '');
      const relPathNoExt = path.relative(POSTS_DIR, filePath).replace(/\\/g, '/').replace(/\.md$/i, '');
      const date = parseDateValue(data.date, baseName);

      // Parse categories preserving Jekyll's exact URL convention (lowercased, spaces & Korean kept)
      const categories = toStringArray(data.categories);
      const tags = toStringArray(data.tags);
      const primaryCategory = categories[0] || 'Copilot';

      let slug: string;
      if (typeof data.permalink === 'string' && data.permalink.trim()) {
        slug = data.permalink.trim().replace(/^\/+|\/+$/g, '');
      } else {
        const catSegs = categories.map((c) => c.trim().toLowerCase()).filter(Boolean);
        slug = catSegs.length > 0 ? `${catSegs.join('/')}/${postSlugPart}` : postSlugPart;
      }

      if (usedSlugs.has(slug.toLowerCase())) {
        const ymd = date.toISOString().slice(0, 10);
        slug = `${slug}-${ymd}`;
      }
      usedSlugs.add(slug.toLowerCase());

      const authorId = data.author ? String(data.author).trim() : '';
      const author: Author = (authorId && authors[authorId]) || {
        ...DEFAULT_AUTHOR,
        name: authorId || DEFAULT_AUTHOR.name,
      };

      const bodyImg = extractFirstBodyImage(body);
      const plainText = stripMarkdownToText(body);
      const excerpt =
        (data.excerpt && String(data.excerpt).trim()) ||
        (plainText.length > 160 ? plainText.slice(0, 158) + '…' : plainText);

      const isMonthlyCopilot =
        filePath.toLowerCase().includes('monthlycopilot') ||
        categories.some((c) => c.toLowerCase() === 'monthlycopilot') ||
        body.includes('monthlycopilot-page');

      let monthlyTheme: Post['monthlyTheme'] = 'default';
      if (body.includes('monthlycopilot-page--agent')) monthlyTheme = 'agent';
      else if (body.includes('monthlycopilot-page--education')) monthlyTheme = 'education';
      else if (body.includes('monthlycopilot-page--adoption')) monthlyTheme = 'adoption';
      else if (body.includes('monthlycopilot-page--security')) monthlyTheme = 'security';

      const charCount = plainText.length;
      const readingMinutes = Math.max(2, Math.round(charCount / 650));

      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, '0');
      const d = String(date.getDate()).padStart(2, '0');
      const weekInfo = getIsoWeekInfo(date);

      const headerActions: HeaderAction[] = Array.isArray(data.header?.actions)
        ? data.header.actions
            .filter((a: any) => a && a.url)
            .map((a: any) => ({ label: String(a.label || '원문 보기'), url: String(a.url) }))
        : [];

      const gallery: GalleryItem[] = Array.isArray(data.gallery) ? data.gallery : [];
      const canonicalPath = encodeRoutePath(slug);

      posts.push({
        id: baseName,
        relPathNoExt,
        slug,
        url: withBase(canonicalPath),
        canonicalPath,
        filePath,
        title: String(data.title || postSlugPart).trim(),
        date,
        dateStr: `${y}.${m}.${d}`,
        isoDate: date.toISOString(),
        yearMonth: `${y}-${m}`,
        weekKey: weekInfo.key,
        categories,
        primaryCategory,
        tags,
        excerpt,
        authorId: authorId || 'mwkorea',
        author,
        thumbnail: bodyImg,
        hasRealImage: Boolean(bodyImg),
        isMonthlyCopilot,
        isFeatured: Boolean(data.featured || data.cover),
        isPick: Boolean(data.pick || data.weekly_pick),
        monthlyTheme,
        readingMinutes,
        rawBody: body,
        fullSessionUrl: data.full_session_url ? String(data.full_session_url).trim() : undefined,
        headerActions,
        gallery,
      });
    } catch {
      // Gracefully ignore unreadable files
    }
  }

  posts.sort((a, b) => b.date.getTime() - a.date.getTime());
  cachedPosts = posts;
  return posts;
}

export function getStaticPages(): StaticPage[] {
  if (cachedStaticPages) return cachedStaticPages;
  const pages: StaticPage[] = [];
  if (!fs.existsSync(PAGES_DIR)) return pages;

  // Dedicated Astro pages replace category/tag/year/404 archive templates
  const skipFiles = new Set(['404.md', 'category-archive.md', 'tag-archive.md', 'year-archive.md']);
  for (const fn of fs.readdirSync(PAGES_DIR)) {
    if (!fn.endsWith('.md') || skipFiles.has(fn)) continue;
    const fp = path.join(PAGES_DIR, fn);
    const raw = fs.readFileSync(fp, 'utf-8').replace(/^\uFEFF/, '');
    const parsed = matter(raw);
    const data = parsed.data || {};
    const permalink = String(data.permalink || `/${fn.replace(/\.md$/i, '')}/`).trim();
    const slug = permalink.replace(/^\/+|\/+$/g, '');
    pages.push({
      slug,
      url: withBase(`/${slug}/`),
      title: String(data.title || slug).trim(),
      excerpt: String(data.excerpt || '').trim(),
      rawBody: parsed.content || '',
      isHidden: slug.startsWith('hidden/'),
    });
  }

  cachedStaticPages = pages;
  return pages;
}

export function renderMarkdownHtml(
  rawBody: string,
  options: {
    title?: string;
    pageUrl?: string;
    fullSessionUrl?: string;
    gallery?: GalleryItem[];
    allPosts?: Post[];
  } = {}
): { html: string; headings: TocHeading[] } {
  let content = rawBody;

  // Strip {% raw %} / {% endraw %}
  content = content.replace(/\{%-?\s*(?:raw|endraw)\s*-?%\}/g, '');

  // Replace {{ page.url | absolute_url }}
  const absUrl = `${SITE_URL}${options.pageUrl || withBase('/')}`;
  content = content.replace(/\{\{\s*page\.url\s*\|\s*absolute_url\s*\}\}/g, absUrl);

  // Replace {{ '...' | relative_url }}
  content = content.replace(/\{\{\s*['"]([^'"]+)['"]\s*\|\s*relative_url\s*\}\}/g, (_m, p1) =>
    withBase(normalizeAssetUrl(p1))
  );

  // Replace {% post_url ... %}
  content = content.replace(/\{%\s*post_url\s+([^\s%]+)\s*%\}/g, (_m, target) => {
    const list = options.allPosts || getAllPosts();
    const cleanTarget = target.trim().replace(/^\/+|\/+$/g, '');
    const found = list.find(
      (p) => p.relPathNoExt === cleanTarget || p.id === cleanTarget || p.relPathNoExt.endsWith(`/${cleanTarget}`)
    );
    return found ? found.url : withBase('/archive/');
  });

  // Replace {% include video id="..." provider="..." %}
  content = content.replace(/\{%\s*include\s+video\s+([^%]+)%\}/g, (_m, attrs) => {
    const idMatch = attrs.match(/id=["']([^"']+)["']/);
    const provMatch = attrs.match(/provider=["']([^"']+)["']/);
    const id = idMatch?.[1] || '';
    const provider = (provMatch?.[1] || 'youtube').toLowerCase();
    if (!id) return '';
    if (provider === 'youtube') {
      return `<div class="video-embed"><iframe src="https://www.youtube.com/embed/${id}" title="YouTube video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
    }
    if (provider === 'vimeo') {
      return `<div class="video-embed"><iframe src="https://player.vimeo.com/video/${id}" title="Vimeo video" loading="lazy" allowfullscreen></iframe></div>`;
    }
    return '';
  });

  // Replace {% include gallery ... %}
  content = content.replace(/\{%\s*include\s+gallery[^%]*%\}/g, () => {
    const items = options.gallery || [];
    if (items.length === 0) return '';
    const figures = items
      .map((item) => {
        const src = withBase(normalizeAssetUrl(item.image_path || item.url || ''));
        const href = item.url ? withBase(normalizeAssetUrl(item.url)) : src;
        const alt = (item.alt || item.title || '').replace(/"/g, '&quot;');
        return `<a href="${href}" target="_blank" rel="noopener noreferrer"><img src="${src}" alt="${alt}" loading="lazy" /></a>`;
      })
      .join('');
    return `<div class="gallery-grid">${figures}</div>`;
  });

  // Replace {% include full-session-link.html %}
  content = content.replace(/\{%\s*include\s+full-session-link\.html\s*%\}/g, () => {
    if (options.fullSessionUrl) {
      return `<div class="mc-callout">
        <h2>전체 세션으로 더 깊이 살펴보세요</h2>
        <p>하이라이트에서 만난 이야기를 전체 세션에서 이어 보세요.</p>
        <p><a class="mc-btn" href="${options.fullSessionUrl}" target="_blank" rel="noopener noreferrer">전체 세션 보기 →</a></p>
      </div>`;
    }
    return `<div class="mc-callout">
      <h2>전체 세션으로 더 깊이 살펴보세요</h2>
      <p>하이라이트에서 만난 이야기를 전체 세션에서 이어 보세요.</p>
      <p class="mc-card-note">링크 준비 중 · 전체 세션 주소는 추후 연결됩니다.</p>
    </div>`;
  });

  // Normalize asset paths for configured SITE_BASE
  const assetPrefix = withBase('/assets/');
  content = content.replace(/\/mwkorea\/assets\//g, assetPrefix);
  content = content.replace(/(["'(\s])\/assets\//g, `$1${assetPrefix}`);

  // Strip any leftover Liquid block tags safely
  content = content.replace(/\{%[\s\S]*?%\}/g, '');

  // Remove duplicated leading H1 when identical to post title
  if (options.title) {
    const firstH1 = content.match(/^\s*#\s+(.+)\r?\n/);
    if (firstH1) {
      const cleanH1 = firstH1[1].trim().replace(/[*_`]/g, '');
      if (cleanH1 === options.title || options.title.includes(cleanH1.slice(0, 15))) {
        content = content.slice(firstH1[0].length);
      }
    }
  }

  const headings: TocHeading[] = [];
  const usedIds = new Set<string>();
  const makeId = (text: string) => {
    const base =
      text
        .replace(/<[^>]+>/g, '')
        .trim()
        .toLowerCase()
        .replace(/[^\w가-힣\s-]/g, '')
        .replace(/\s+/g, '-') || 'section';
    let id = base;
    let i = 2;
    while (usedIds.has(id)) {
      id = `${base}-${i++}`;
    }
    usedIds.add(id);
    return id;
  };

  let html = marked.parse(content, { gfm: true, breaks: false }) as string;

  html = html.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (match, lvl, attrs, inner) => {
    const depth = Number(lvl);
    const plain = inner.replace(/<[^>]+>/g, '').trim();
    if (!plain) return match;
    const idMatch = attrs.match(/id=["']([^"']+)["']/i);
    const id = idMatch ? idMatch[1] : makeId(plain);
    headings.push({ depth, text: plain, slug: id });
    if (idMatch) return match;
    return `<h${depth}${attrs} id="${id}">${inner}</h${depth}>`;
  });

  // Open links inside post content in a new tab (except in-page #anchor links and mailto:)
  html = html.replace(/<a\s+([^>]*href=["'](?!#|mailto:)([^"']+)["'][^>]*)>/gi, (match, attrs) => {
    if (/\btarget=/i.test(attrs)) return match;
    const hasRel = /\brel=/i.test(attrs);
    return hasRel
      ? `<a ${attrs} target="_blank">`
      : `<a ${attrs} target="_blank" rel="noopener noreferrer">`;
  });

  return { html, headings };
}

export function renderPostHtml(post: Post): { html: string; headings: TocHeading[] } {
  return renderMarkdownHtml(post.rawBody, {
    title: post.title,
    pageUrl: post.url,
    fullSessionUrl: post.fullSessionUrl,
    gallery: post.gallery,
    allPosts: getAllPosts(),
  });
}

export function getTopicBadge(post: Post): { label: string; tone: string } {
  const hay = `${post.title} ${post.categories.join(' ')} ${post.tags.join(' ')}`.toLowerCase();
  if (post.isMonthlyCopilot) return { label: '월간 코파일럿', tone: 'cobalt' };
  if (hay.includes('purview') || hay.includes('보안') || hay.includes('dlp') || hay.includes('security') || hay.includes('거버넌스')) {
    return { label: '보안 · 거버넌스', tone: 'rose' };
  }
  if (hay.includes('copilot studio') || hay.includes('agent') || hay.includes('에이전트')) {
    return { label: 'Agent & Studio', tone: 'indigo' };
  }
  if (hay.includes('teams')) return { label: 'Teams', tone: 'violet' };
  if (hay.includes('sharepoint') || hay.includes('spfx') || hay.includes('onedrive')) {
    return { label: 'SharePoint', tone: 'teal' };
  }
  if (hay.includes('excel') || hay.includes('powerpoint') || hay.includes('word') || hay.includes('outlook')) {
    return { label: 'M365 Apps', tone: 'emerald' };
  }
  return { label: post.primaryCategory || 'Copilot', tone: 'slate' };
}

function scorePostForSpotlight(p: Post): number {
  let score = 0;
  if (p.isFeatured) score += 1000;
  if (p.isPick) score += 500;
  if (p.isMonthlyCopilot) score += 120;
  if (p.title.includes('키노트') || p.title.includes('Roundup') || p.title.includes("What's New")) score += 60;
  if (p.hasRealImage) score += 80;
  score += Math.min(30, p.readingMinutes * 3);
  return score;
}

export function getWeeklyIssues(posts: Post[] = getAllPosts()): WeeklyIssue[] {
  if (cachedWeeklyIssues) return cachedWeeklyIssues;

  const grouped = new Map<string, Post[]>();
  for (const p of posts) {
    if (!grouped.has(p.weekKey)) grouped.set(p.weekKey, []);
    grouped.get(p.weekKey)!.push(p);
  }

  const keysAsc = Array.from(grouped.keys()).sort((a, b) => a.localeCompare(b));
  const issueNoMap = new Map<string, number>();
  keysAsc.forEach((k, i) => issueNoMap.set(k, i + 1));

  const issues: WeeklyIssue[] = [];
  for (const key of keysAsc.slice().reverse()) {
    const list = grouped.get(key)!;
    list.sort((a, b) => b.date.getTime() - a.date.getTime());

    const ranked = list.slice().sort((a, b) => scorePostForSpotlight(b) - scorePostForSpotlight(a));
    const cover = ranked[0];
    const picks = ranked.filter((p) => p.slug !== cover.slug).slice(0, 3);
    const spotlightSlugs = new Set([cover.slug, ...picks.map((p) => p.slug)]);
    const briefings = list.filter((p) => !spotlightSlugs.has(p.slug));

    const topicMap = new Map<string, { label: string; tone: string; count: number }>();
    for (const p of list) {
      const b = getTopicBadge(p);
      const existing = topicMap.get(b.label);
      if (existing) existing.count++;
      else topicMap.set(b.label, { label: b.label, tone: b.tone, count: 1 });
    }
    const topicCounts = Array.from(topicMap.values()).sort((a, b) => b.count - a.count);

    const info = getIsoWeekInfo(list[0].date);
    const topTopics = topicCounts.slice(0, 3).map((t) => t.label).join(' · ');

    issues.push({
      key: info.key,
      issueNo: issueNoMap.get(key) || 1,
      year: info.year,
      week: info.week,
      title: info.title,
      shortTitle: info.shortTitle,
      dateRange: info.dateRange,
      startDate: info.monday,
      endDate: info.sunday,
      url: withBase(`/weekly/${info.key}/`),
      posts: list,
      cover,
      picks,
      briefings,
      topicCounts,
      headlineSummary: `${topTopics} 중심 · 총 ${list.length}편 업데이트`,
    });
  }

  cachedWeeklyIssues = issues;
  return issues;
}

export function getMonthlyIssues(posts: Post[] = getAllPosts()): MonthlyIssue[] {
  const mcPosts = posts.filter((p) => p.isMonthlyCopilot);
  const groups = new Map<string, Post[]>();
  for (const p of mcPosts) {
    const stripMatch = p.rawBody.match(/월간\s*코파일럿\s*(\d{1,2})월호/);
    const year = p.date.getFullYear();
    const issueKey = stripMatch
      ? `${year}-${String(Number(stripMatch[1])).padStart(2, '0')}`
      : p.yearMonth;
    if (!groups.has(issueKey)) groups.set(issueKey, []);
    groups.get(issueKey)!.push(p);
  }

  const issues: MonthlyIssue[] = [];
  for (const [key, list] of groups.entries()) {
    const [y, m] = key.split('-');
    const monthNum = Number(m);
    const hasIgnite = list.some((p) => p.title.toLowerCase().includes('ignite'));
    issues.push({
      key,
      label: `${y}년 ${monthNum}월호`,
      subtitle: hasIgnite
        ? 'Microsoft Ignite 2026 특집 · Copilot, Microsoft IQ & Agent 365'
        : `${y}년 ${monthNum}월 주요 Copilot 업데이트와 실전 활용 가이드`,
      posts: list,
    });
  }
  issues.sort((a, b) => b.key.localeCompare(a.key));
  return issues;
}

export function getSeriesCollections(posts: Post[] = getAllPosts()): SeriesCollection[] {
  const defs = [
    {
      id: 'agentschool',
      name: 'Agent School',
      eyebrow: 'HANDS-ON CURRICULUM',
      description: 'Copilot Studio와 선언적 에이전트를 처음부터 실전 배포까지 단계별로 익히는 20편 커리큘럼.',
      accent: '#38bdf8',
      match: (p: Post) =>
        p.categories.some((c) => c.toLowerCase() === 'agentschool') ||
        p.filePath.toLowerCase().includes('agentschool'),
    },
    {
      id: 'dailyprompt',
      name: 'Copilot 30일 프롬프트 챌린지',
      eyebrow: 'DAILY PROMPT SERIES',
      description: '매일 업무에서 바로 써먹는 실무 프롬프트 30선. 보고서·메일·회의·기획 시나리오별 가이드.',
      accent: '#a78bfa',
      match: (p: Post) =>
        p.filePath.toLowerCase().includes('dailyprompt') ||
        p.categories.some((c) => c.toLowerCase().includes('daily prompt')),
    },
    {
      id: 'agenthon',
      name: '코파일럿 에이전트톤 2025',
      eyebrow: 'COMMUNITY SHOWCASE',
      description: '현업 전문가들이 직접 설계하고 시연한 실전 에이전트 사례 모음.',
      accent: '#34d399',
      match: (p: Post) =>
        p.filePath.toLowerCase().includes('agenthon') ||
        p.categories.some((c) => c.includes('에이전트톤')),
    },
    {
      id: 'playwithcopilot',
      name: 'Play with Copilot & Teams',
      eyebrow: 'WORKPLACE GUIDES',
      description: 'Teams, SharePoint, Windows 365와 Copilot을 결합한 모던워크 실무 팁 시리즈.',
      accent: '#fbbf24',
      match: (p: Post) =>
        p.categories.some((c) => ['playwithcopilot', 'teams', 'copilot5week'].includes(c.toLowerCase())),
    },
  ];

  return defs.map((d) => ({
    id: d.id,
    name: d.name,
    eyebrow: d.eyebrow,
    description: d.description,
    accent: d.accent,
    posts: posts.filter(d.match),
  }));
}

export function getAuthorDirectory(posts: Post[] = getAllPosts()): Author[] {
  const authors = getAuthors();
  const counts = new Map<string, number>();
  for (const p of posts) {
    counts.set(p.authorId, (counts.get(p.authorId) || 0) + 1);
  }
  const list = Object.values(authors).map((a) => ({
    ...a,
    postCount: counts.get(a.id) || 0,
  }));
  list.sort((a, b) => (b.postCount || 0) - (a.postCount || 0));
  return list;
}

export function getPortalGroups(): PortalGroup[] {
  if (cachedPortalGroups) return cachedPortalGroups;
  if (!fs.existsSync(PORTAL_FILE)) return [];
  const raw = fs.readFileSync(PORTAL_FILE, 'utf-8').replace(/^\uFEFF/, '');
  const parsed = (yaml.load(raw) as { groups?: PortalGroup[] }) || {};
  const rawGroups = Array.isArray(parsed.groups) ? parsed.groups : [];
  cachedPortalGroups = rawGroups.map((g) => ({
    ...g,
    items: (g.items || []).map((it) => ({
      ...it,
      url: it.internal ? withBase(it.url) : it.url,
    })),
  }));
  return cachedPortalGroups;
}

export function getFamilySites(): FamilySite[] {
  if (cachedFamilySites) return cachedFamilySites;
  if (!fs.existsSync(FAMILY_SITES_FILE)) return [];
  const raw = fs.readFileSync(FAMILY_SITES_FILE, 'utf-8').replace(/^\uFEFF/, '');
  const parsed = (yaml.load(raw) as { sites?: FamilySite[] }) || {};
  cachedFamilySites = Array.isArray(parsed.sites) ? parsed.sites.filter((s) => s && s.name && s.url) : [];
  return cachedFamilySites;
}
