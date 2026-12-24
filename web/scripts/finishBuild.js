import { cp, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { LANGUAGES, NOT_FOUND_PATH, SITE_URL, legacyPaths, pages } from '../src/pages.js';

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

  for (const [from, to] of Object.entries(legacyPaths)) {
    const folder = path.join(buildDirectory, from);
    await mkdir(folder, { recursive: true });
    await writeFile(path.join(folder, 'index.html'), getRedirectPage(basename.replace(/\/$/, '') + to, SITE_URL + to));
  }

  // Catches a page that was silently rendered empty
  const home = await readFile(path.join(buildDirectory, 'index.html'), 'utf8');
  if (!home.includes('<h1')) throw new Error('The home page was not pre-rendered');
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

// The script keeps the anchor, e.g. /rooms#room-blue
function getRedirectPage(target, canonical) {
  return `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="utf-8">
    <title>Le Jardin Clos</title>
    <link rel="canonical" href="${canonical}">
    <script>location.replace('${target}' + location.hash);</script>
    <meta http-equiv="refresh" content="0; url=${target}">
  </head>
  <body><a href="${target}">Le Jardin Clos</a></body>
</html>
`;
}
