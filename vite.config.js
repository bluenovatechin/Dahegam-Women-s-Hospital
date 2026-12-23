import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { hospitalSchema, notFoundPage, pages, pageUrl } from './src/seo.js';

// Public address of the site, with a trailing slash. When the hospital's own domain
// is ready, change this one line (for example 'https://example.org/').
const SITE_URL = 'https://bluenovatechin.github.io/Dahegam-Women-s-Hospital/';

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function headFor(page) {
  const title = escapeHtml(page.title.en);
  const description = escapeHtml(page.description.en);
  const tags = [`<title>${title}</title>`, `<meta name="description" content="${description}" />`];
  if (page.path === null) {
    tags.push('<meta name="robots" content="noindex" />');
    return tags.join('\n    ');
  }
  const url = pageUrl(SITE_URL, page.path);
  tags.push(
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}images/og-image.jpg" />`,
    '<meta name="twitter:card" content="summary_large_image" />'
  );
  if (page.path === '/') {
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(hospitalSchema(SITE_URL))}</script>`
    );
  }
  return tags.join('\n    ');
}

/** Writes an HTML file per page so each address has its own title, plus 404, sitemap and robots. */
function staticPages() {
  let outDir;
  return {
    name: 'static-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      const HEAD = /<!-- page-head -->[\s\S]*?<!-- \/page-head -->/;
      if (!HEAD.test(template)) throw new Error('index.html is missing the page-head markers');
      const render = (page) => template.replace(HEAD, () => headFor(page));

      for (const page of pages) {
        const dir = resolve(outDir, `.${page.path}`);
        mkdirSync(dir, { recursive: true });
        writeFileSync(resolve(dir, 'index.html'), render(page));
      }
      writeFileSync(resolve(outDir, '404.html'), render(notFoundPage));

      const urls = pages.map((p) => `  <url><loc>${pageUrl(SITE_URL, p.path)}</loc></url>`);
      writeFileSync(
        resolve(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
      );
      writeFileSync(
        resolve(outDir, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`
      );
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? new URL(SITE_URL).pathname : '/',
  define: { __SITE_URL__: JSON.stringify(SITE_URL) },
  plugins: [react(), tailwindcss(), staticPages()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
}));
