import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = resolve(ROOT_DIR, 'dist');
const DIST_SERVER_DIR = resolve(ROOT_DIR, 'dist-server');
const SITE_URL = (process.env.VITE_SITE_URL || 'https://sreerajsree9645.github.io').replace(
  /\/+$/,
  '',
);

async function main() {
  const serverEntryPath = resolve(DIST_SERVER_DIR, 'entry-server.js');
  if (!existsSync(serverEntryPath)) {
    throw new Error(`Missing SSR entry bundle at ${serverEntryPath}`);
  }

  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const appHtml = render();

  const indexPath = resolve(DIST_DIR, 'index.html');
  let html = readFileSync(indexPath, 'utf-8');

  if (!html.includes('<!--app-html-->')) {
    throw new Error('Expected <!--app-html--> placeholder in dist/index.html');
  }

  html = html.replace('<!--app-html-->', appHtml);
  html = html.replaceAll('https://sreerajsree9645.github.io', SITE_URL);

  writeFileSync(indexPath, html, 'utf-8');

  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
  writeFileSync(resolve(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  writeFileSync(resolve(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');

  rmSync(DIST_SERVER_DIR, { recursive: true, force: true });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
