/**
 * Turn the single-page build into one real HTML file per marketing route,
 * and write the sitemap and robots.txt beside them.
 *
 * WHY THIS EXISTS. GitHub Pages has no redirect rules, so the SPA fallback
 * is `cp dist/index.html dist/404.html`. Pages serves that file for any
 * unmatched path WITH A 404 STATUS. A person never notices — the app boots
 * and routes normally — but a crawler is told the page does not exist, and
 * 56 of the 57 marketing routes were unindexable for that reason alone.
 * pages.yml said as much in a comment: "Good enough for people, not for
 * crawlers."
 *
 * Writing dist/products/batch-records/index.html makes Pages serve that
 * path with a 200 and real markup in the body. The 404.html fallback stays
 * for anything genuinely unknown, which is what it is for.
 *
 * IT RUNS AFTER `vite build`, NOT INSTEAD OF IT. dist/index.html is the
 * template: it already carries the hashed asset links, the CSP and the
 * icons, and copying those by hand would be a second copy to keep in step.
 * This reads it, swaps in the rendered body and the per-route head, and
 * writes the result. The bundle still boots and takes over on load, so
 * behaviour for a person is unchanged.
 *
 * NOT HYDRATION. The app calls createRoot().render(), which discards the
 * server markup and renders again. That is deliberate: hydrateRoot would
 * demand the two trees match exactly and turn any mismatch into a blank
 * page, which is a bad trade for a marketing site whose only job here is
 * to hand a crawler the words. The cost is one extra render on load.
 *
 * Usage:  node scripts/website/prerender.mjs [dist-dir]
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const require = createRequire(path.join(ROOT, 'package.json'));

//  esbuild is NOT a direct dependency — it arrives under vite. That works
//  and is not worth a second copy in package.json, but it does mean this
//  script can stop resolving because something unrelated changed. Said
//  out loud here rather than surfacing as MODULE_NOT_FOUND from a build
//  step whose name gives no clue.
let esbuild;
try {
  esbuild = require('esbuild');
} catch {
  console.error(
    'prerender: cannot resolve esbuild. It is relied on transitively through vite;\n' +
    '           if vite no longer brings it, add esbuild to devDependencies.\n' +
    '           Without it the marketing routes ship as a single-page app and\n' +
    '           GitHub Pages answers every one of them with a 404 to crawlers.',
  );
  process.exit(1);
}

const DIST = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const ORIGIN = (process.env.SITE_ORIGIN || 'https://criateur.com').replace(/\/$/, '');

const TEMPLATE = path.join(DIST, 'index.html');
if (!fs.existsSync(TEMPLATE)) {
  console.error(`prerender: ${TEMPLATE} not found — run the build first.`);
  process.exit(1);
}

// ── 1. bundle the server side ────────────────────────────────────────
//  NOT INTO dist. Anything written there is published, and a copy of the
//  site's own source bundled for Node is not something to serve.
//
//  Under node_modules/.cache rather than the system temp directory, and
//  that is not arbitrary: node_modules stays external to the bundle, so
//  the file has to sit somewhere Node can resolve react-dom FROM. From
//  /tmp it cannot, and the import fails with ERR_MODULE_NOT_FOUND.
const cacheRoot = path.join(ROOT, 'node_modules', '.cache');
fs.mkdirSync(cacheRoot, { recursive: true });
const workDir = fs.mkdtempSync(path.join(cacheRoot, 'criateur-prerender-'));
const bundlePath = path.join(workDir, 'entry.mjs');
await esbuild.build({
  entryPoints: [path.join(HERE, 'prerender-entry.tsx')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  jsx: 'automatic',
  outfile: bundlePath,
  absWorkingDir: ROOT,
  logLevel: 'warning',
  //  EVERYTHING IN node_modules STAYS EXTERNAL, react-dom/server above
  //  all. It is CommonJS and reaches for `stream`; bundled into an ESM
  //  file that becomes `Dynamic require of "stream" is not supported` at
  //  the first render. Left external, Node loads it the ordinary way.
  //  Relative imports — the website's own source — are still bundled,
  //  which is the part that needs compiling.
  packages: 'external',
  //  The content imports images and css through the bundler in the browser
  //  build; here they are irrelevant to the markup, so they resolve to
  //  nothing rather than failing the build.
  loader: { '.png': 'empty', '.jpg': 'empty', '.svg': 'empty', '.webp': 'empty', '.css': 'empty' },
});

const { routes, renderRoute, titleFor, descriptionFor } =
  await import(pathToFileURL(bundlePath).href);
const ROUTES = routes();

// ── 2. the head for one route ────────────────────────────────────────
const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

//  titleFor and descriptionFor come from src/website/seo.ts, which the
//  app also uses at run time. They are not restated here: two copies of
//  the rule is how the crawler's title and the person's title drift.

//  WB-SEO assigns the schema per URL: Organization and WebSite on the
//  home page, DefinedTermSet on the glossary, BreadcrumbList everywhere
//  else. Nothing is added that the map does not list.
function schemaFor(meta) {
  const url = ORIGIN + (meta.path === '/' ? '/' : meta.path);
  const blocks = [];

  if (meta.path === '/') {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Criateur',
      url: ORIGIN + '/',
      description: descriptionFor(meta),
    });
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Criateur',
      url: ORIGIN + '/',
    });
  } else {
    //  The trail the page itself draws, with Home in front of it.
    const items = [{ name: 'Home', item: ORIGIN + '/' }];
    for (const c of meta.trail) {
      if (!c?.label) continue;
      items.push({ name: c.label, item: ORIGIN + (c.href || meta.path) });
    }
    if (items.length === 1) items.push({ name: meta.h1.replace(/\s*\.\s*$/, ''), item: url });
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((it, i) => ({
        '@type': 'ListItem', position: i + 1, name: it.name, item: it.item,
      })),
    });
  }

  if (meta.path === '/resources/glossary') {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'DefinedTermSet',
      name: 'Criateur GMP and regulatory glossary',
      url,
    });
  }
  return blocks;
}

function headFor(meta) {
  const url = ORIGIN + (meta.path === '/' ? '/' : meta.path);
  const title = titleFor(meta);
  const desc = descriptionFor(meta);
  const json = schemaFor(meta)
    .map((b) => `  <script type="application/ld+json">${JSON.stringify(b)}</script>`)
    .join('\n');
  return [
    `  <title>${esc(title)}</title>`,
    `  <meta name="description" content="${esc(desc)}" />`,
    `  <link rel="canonical" href="${esc(url)}" />`,
    `  <meta property="og:type" content="website" />`,
    `  <meta property="og:site_name" content="Criateur" />`,
    `  <meta property="og:url" content="${esc(url)}" />`,
    `  <meta property="og:title" content="${esc(title)}" />`,
    `  <meta property="og:description" content="${esc(desc)}" />`,
    `  <meta name="twitter:card" content="summary_large_image" />`,
    `  <meta name="twitter:title" content="${esc(title)}" />`,
    `  <meta name="twitter:description" content="${esc(desc)}" />`,
    json,
  ].filter(Boolean).join('\n');
}

// ── 3. write one file per route ──────────────────────────────────────
const template = fs.readFileSync(TEMPLATE, 'utf8');

//  Everything the per-route head replaces. The template's own copies are
//  the home page's; leaving them in would give every page two titles and
//  two canonicals, and a crawler is entitled to believe either.
const STRIP = [
  /^[ \t]*<title>[\s\S]*?<\/title>[ \t]*\r?\n/mi,
  /^[ \t]*<meta\s+name="description"[\s\S]*?\/>[ \t]*\r?\n/mi,
  /^[ \t]*<link\s+rel="canonical"[\s\S]*?\/>[ \t]*\r?\n/mi,
  /^[ \t]*<meta\s+property="og:(type|site_name|url|title|description)"[\s\S]*?\/>[ \t]*\r?\n/gmi,
  /^[ \t]*<meta\s+name="twitter:(card|title|description)"[\s\S]*?\/>[ \t]*\r?\n/gmi,
];

const ROOT_DIV = /<div id="root"><\/div>/;
if (!ROOT_DIV.test(template)) {
  console.error('prerender: could not find <div id="root"></div> in the built index.html.');
  process.exit(1);
}

let written = 0;
const failures = [];

for (const meta of ROUTES) {
  let html;
  try {
    html = renderRoute(meta.path);
  } catch (err) {
    failures.push(`${meta.path}: ${err?.message ?? err}`);
    continue;
  }

  let page = template;
  for (const re of STRIP) page = page.replace(re, '');
  page = page.replace('</head>', `${headFor(meta)}\n</head>`);
  page = page.replace(ROOT_DIV, `<div id="root">${html}</div>`);

  const outDir = meta.path === '/' ? DIST : path.join(DIST, meta.path.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), page);
  written++;
}

if (failures.length) {
  console.error('prerender: these routes did not render:');
  for (const f of failures) console.error('  ' + f);
  process.exit(1);
}

// ── 4. sitemap and robots ────────────────────────────────────────────
//  Both are generated from the same route list that was just rendered, so
//  the sitemap cannot list a URL that does not exist or miss one that does.
const today = new Date().toISOString().slice(0, 10);

function writeSitemap() {
  const urls = ROUTES.map((m) => {
    const loc = ORIGIN + (m.path === '/' ? '/' : m.path);
    //  The home page and the three index pages are the ones worth
    //  recrawling often; a product page changes when the product does.
    const priority = m.path === '/' ? '1.0'
      : m.path.split('/').length === 2 ? '0.8' : '0.6';
    return `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${today}</lastmod>\n` +
           `    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  }).join('\n');
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    `${urls}\n</urlset>\n`);
}
writeSitemap();

//  /sign-in is the application, not a page of the site: WB-SEO marks it
//  "none (noindex)". Everything under it is behind authentication and has
//  nothing for a crawler, so it is disallowed here as well as left out of
//  the sitemap.
fs.writeFileSync(path.join(DIST, 'robots.txt'),
  [
    'User-agent: *',
    'Allow: /',
    '',
    '# The application, not the site. WB-SEO marks /sign-in "none (noindex)".',
    'Disallow: /sign-in',
    'Disallow: /portal',
    'Disallow: /login',
    '',
    `Sitemap: ${ORIGIN}/sitemap.xml`,
    '',
  ].join('\n'));

fs.rmSync(workDir, { recursive: true, force: true });

console.log(`prerender: ${written} routes written to ${DIST}`);
console.log(`prerender: sitemap.xml lists ${ROUTES.length} urls; robots.txt points at ${ORIGIN}/sitemap.xml`);
