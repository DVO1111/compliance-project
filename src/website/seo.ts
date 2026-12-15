/**
 * One answer to "what goes in the head for this URL", used twice.
 *
 * The prerender reads it at build time to write each page's <head>; the
 * app reads it at run time to keep the title honest after a client-side
 * navigation, where no document is fetched and the head would otherwise
 * still describe the page somebody arrived on.
 *
 * Both have to agree. A title the crawler sees and a title the person
 * sees that differ is the kind of thing nobody notices for months, so
 * the rule lives here once rather than in both callers.
 *
 * WHERE THE WORDS COME FROM. The design's SEO page map (WB-SEO) fixes the
 * H1 and the schema for every URL and then says plainly: "Titles, meta
 * descriptions and primary keywords need your keyword list; nothing is
 * invented here." So nothing is invented here either. A title is the
 * page's own H1; a description is the H1 and the standfirst, which is the
 * sentence already printed under it. Writing a keyword-targeted title
 * instead is a content decision that needs the keyword list, and until
 * that exists the page's own words are the honest version — and they at
 * least describe the page, which one shared title for 57 pages did not.
 */
import { LINKS_INDEX_PAGES } from './content/indexes';
import { PLATFORM_PAGES } from './content/platform';
import { SOLUTION_PAGES } from './content/solutions';
import { INDUSTRY_PAGES } from './content/industries';
import { RESOURCE_PAGES } from './content/resources';
import { COMPANY_PAGES } from './content/company';

import batchRecords from './content/products/batch-records';
import masterFormula from './content/products/master-formula';
import materialsAndLots from './content/products/materials-and-lots';
import deviationsAndCapa from './content/products/deviations-and-capa';
import batchRelease from './content/products/batch-release';
import certificateOfAnalysis from './content/products/certificate-of-analysis';
import documentsAndTraining from './content/products/documents-and-training';
import regulatorySubmissions from './content/products/regulatory-submissions';
import licencesAndRegistrations from './content/products/licences-and-registrations';
import facilityMonitoring from './content/products/facility-monitoring';

export interface RouteMeta {
  path: string;
  /** The page's H1, exactly as WB-SEO specifies it. */
  h1: string;
  /** The sentence under the H1, where the page has one. */
  standfirst?: string;
  /** The trail the page draws, for the BreadcrumbList schema. */
  trail: { label: string; href: string }[];
}

type AnyHero = {
  path: string;
  hero?: {
    title?: string;
    standfirst?: string;
    breadcrumb?: { label: string; href: string }[];
  };
};

const GROUPS: AnyHero[][] = [
  LINKS_INDEX_PAGES as unknown as AnyHero[],
  PLATFORM_PAGES as unknown as AnyHero[],
  SOLUTION_PAGES as unknown as AnyHero[],
  INDUSTRY_PAGES as unknown as AnyHero[],
  RESOURCE_PAGES as unknown as AnyHero[],
  COMPANY_PAGES as unknown as AnyHero[],
  [
    batchRecords, masterFormula, materialsAndLots, deviationsAndCapa,
    batchRelease, certificateOfAnalysis, documentsAndTraining,
    regulatorySubmissions, licencesAndRegistrations, facilityMonitoring,
  ] as unknown as AnyHero[],
];

/**
 * The four pages whose hero is written inline in their component rather
 * than in a content file, so it cannot be read off the lists above.
 */
const INLINE: Record<string, { h1: string; standfirst?: string }> = {
  '/': {
    h1: 'The operating system for regulated manufacturing.',
    standfirst:
      'Execute quality. Control compliance. Prove it instantly. Built for Nigerian pharmaceutical and food manufacturers.',
  },
  '/products': {
    h1: 'Ten products. One record.',
    standfirst: 'Each one works on its own. All of them share the same chain of records.',
  },
  '/platform': {
    h1: 'The engine underneath is the point.',
    standfirst: 'Anyone can build a form. The difficulty is making the rules hold.',
  },
  '/request-a-demo': {
    h1: 'See the chain, not a tour.',
  },
};

const BY_PATH: Map<string, RouteMeta> = (() => {
  const map = new Map<string, RouteMeta>();
  for (const group of GROUPS) {
    for (const page of group ?? []) {
      if (!page?.path) continue;
      map.set(page.path, {
        path: page.path,
        h1: page.hero?.title ?? '',
        standfirst: page.hero?.standfirst,
        trail: page.hero?.breadcrumb ?? [],
      });
    }
  }
  for (const [path, meta] of Object.entries(INLINE)) {
    const existing = map.get(path);
    map.set(path, {
      path,
      h1: existing?.h1 || meta.h1,
      standfirst: existing?.standfirst || meta.standfirst,
      trail: existing?.trail ?? [],
    });
  }
  return map;
})();

export function routeMeta(path: string): RouteMeta | undefined {
  return BY_PATH.get(path);
}

export function allRouteMeta(): RouteMeta[] {
  return [...BY_PATH.values()].sort((a, b) => a.path.localeCompare(b.path));
}

/**
 * The H1 with the brand after it.
 *
 * Several H1s are sentences ending in a full stop, which reads wrong in a
 * tab and in a search result, so the stop comes off. Nothing else about
 * the copy is touched.
 */
export function titleFor(meta: RouteMeta): string {
  const h1 = meta.h1.replace(/\s*\.\s*$/, '');
  return meta.path === '/' ? `Criateur — ${h1}` : `${h1} · Criateur`;
}

export function descriptionFor(meta: RouteMeta): string {
  const text = meta.standfirst ? `${meta.h1} ${meta.standfirst}` : meta.h1;
  return text.replace(/\s+/g, ' ').trim();
}

/** The site's own origin. Overridden at build time for a preview host. */
export const SITE_ORIGIN = 'https://criateur.com';

export function canonicalFor(path: string): string {
  return SITE_ORIGIN + (path === '/' ? '/' : path);
}

/**
 * Point the document's head at this route.
 *
 * ONLY FOR CLIENT-SIDE NAVIGATION. On first load the head is already
 * correct — the prerender wrote it — and this rewrites it to the same
 * values. It earns its place on the second page: the app changes the URL
 * without fetching anything, so without this the tab, the history entry
 * and anything reading the canonical all still describe the page the
 * person arrived on.
 *
 * It does not touch the structured data. That is per-page and written at
 * build time; rewriting it here would mean shipping the schema builder to
 * the browser to fix something no crawler is present to see.
 */
export function applyHead(path: string): void {
  if (typeof document === 'undefined') return;
  const meta = routeMeta(path);
  if (!meta) return;

  document.title = titleFor(meta);

  const set = (selector: string, create: () => HTMLElement, value: string, attr: string) => {
    let el = document.head.querySelector(selector) as HTMLElement | null;
    if (!el) { el = create(); document.head.appendChild(el); }
    el.setAttribute(attr, value);
  };

  const description = descriptionFor(meta);
  const canonical = canonicalFor(path);

  set('meta[name="description"]',
    () => { const m = document.createElement('meta'); m.setAttribute('name', 'description'); return m; },
    description, 'content');
  set('link[rel="canonical"]',
    () => { const l = document.createElement('link'); l.setAttribute('rel', 'canonical'); return l; },
    canonical, 'href');
  set('meta[property="og:title"]',
    () => { const m = document.createElement('meta'); m.setAttribute('property', 'og:title'); return m; },
    titleFor(meta), 'content');
  set('meta[property="og:description"]',
    () => { const m = document.createElement('meta'); m.setAttribute('property', 'og:description'); return m; },
    description, 'content');
  set('meta[property="og:url"]',
    () => { const m = document.createElement('meta'); m.setAttribute('property', 'og:url'); return m; },
    canonical, 'content');
}
