import { cp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { LANGUAGES, NOT_FOUND_PATH, SITE_URL, pagePaths, pages } from '../src/pages.js';

// Runs after the pages are rendered, and leaves in dist/ exactly what gets uploaded
export default async function finishBuild({ reactRouterConfig }) {
  const { buildDirectory, basename } = reactRouterConfig;
  const client = path.join(buildDirectory, 'client');

  // The pages are in a folder named after the base path, but the assets are not
  if (basename !== '/') {
    await cp(path.join(client, basename), client, { recursive: true });
    await rm(path.join(client, basename.split('/')[1]), { recursive: true });
  }

  const site = `${buildDirectory}-site`;
  await rm(site, { recursive: true, force: true });
  await rename(client, site);
  await rm(buildDirectory, { recursive: true });
  await rename(site, buildDirectory);

  await rm(path.join(buildDirectory, '__spa-fallback.html'), { force: true });
  await rename(path.join(buildDirectory, NOT_FOUND_PATH, 'index.html'), path.join(buildDirectory, '404.html'));
  await rm(path.join(buildDirectory, NOT_FOUND_PATH), { recursive: true });

  await writeFile(path.join(buildDirectory, 'sitemap.xml'), getSitemap());

  // Catches pages that were silently written without their content
  for (const file of [...pagePaths.map((page) => `${page}index.html`), '404.html']) {
    const html = await readFile(path.join(buildDirectory, file), 'utf8');
    if (!html.includes('<h1')) throw new Error(`${file} was not pre-rendered`);
  }
}

function getSitemap() {
  const urls = Object.values(pages).flatMap((page) => {
    const alternates = LANGUAGES.map((lang) => (
      `    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE_URL}${page[lang]}"/>`
    ));
    return LANGUAGES.map((lang) => [
      '  <url>',
      `    <loc>${SITE_URL}${page[lang]}</loc>`,
      ...alternates,
      '  </url>',
    ].join('\n'));
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}
