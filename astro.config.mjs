import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const SITE_URL = process.env.SITE_URL || 'https://microsoft.github.io';
const SITE_BASE = process.env.SITE_BASE ?? '/mwkorea';

const ROOT_STATIC_FILES = [
  'BingSiteAuth.xml',
  'google12891be5dc8527a3.html',
  'copilot-security-blog.html',
  'copilot-surfer_v6.html',
];

const MIME_TYPES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.html': 'text/html; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
};

function serveLocalLegacyFiles(basePrefix) {
  const cleanBase = basePrefix.replace(/\/+$/, '');
  return (req, res, next) => {
    const rawUrl = (req.url || '').split('?')[0];
    let relPath = rawUrl;
    if (cleanBase && relPath.startsWith(cleanBase + '/')) {
      relPath = relPath.slice(cleanBase.length);
    }
    try {
      relPath = decodeURIComponent(relPath);
    } catch {
      // keep raw
    }

    const isAsset = relPath.startsWith('/assets/');
    const rootName = relPath.replace(/^\/+/, '');
    const isRootStatic = ROOT_STATIC_FILES.includes(rootName);

    if (!isAsset && !isRootStatic) return next();

    const fullPath = path.join(ROOT_DIR, rootName);
    if (!fullPath.startsWith(ROOT_DIR) || !fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
      return next();
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
    fs.createReadStream(fullPath).pipe(res);
  };
}

function legacyStaticIntegration() {
  return {
    name: 'mwkorea-legacy-static',
    hooks: {
      'astro:server:setup': ({ server }) => {
        server.middlewares.use(serveLocalLegacyFiles(SITE_BASE));
      },
      'astro:build:done': ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        fs.writeFileSync(path.join(outDir, '.nojekyll'), '');

        for (const file of ROOT_STATIC_FILES) {
          const src = path.join(ROOT_DIR, file);
          if (fs.existsSync(src)) {
            fs.copyFileSync(src, path.join(outDir, file));
          }
        }

        if (process.env.SKIP_ASSETS_COPY === '1') {
          logger.info('SKIP_ASSETS_COPY=1: skipped copying assets/ into dist.');
          return;
        }

        const assetsSrc = path.join(ROOT_DIR, 'assets');
        const assetsDest = path.join(outDir, 'assets');
        if (fs.existsSync(assetsSrc)) {
          fs.cpSync(assetsSrc, assetsDest, { recursive: true, force: true });
          logger.info('Copied assets/ into dist/assets.');
        }
      },
    },
  };
}

export default defineConfig({
  site: SITE_URL,
  base: SITE_BASE,
  output: 'static',
  compressHTML: true,
  trailingSlash: 'ignore',
  integrations: [legacyStaticIntegration()],
  vite: {
    plugins: [
      {
        name: 'mwkorea-preview-legacy-static',
        configurePreviewServer(server) {
          server.middlewares.use(serveLocalLegacyFiles(SITE_BASE));
        },
      },
    ],
  },
});
