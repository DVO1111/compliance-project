/**
 * The server-rendering side of the prerender. Bundled by prerender.mjs and
 * run in Node; nothing here reaches the browser.
 *
 * The metadata itself lives in src/website/seo.ts, which the app also
 * reads at run time — one rule for what goes in the head, so the title a
 * crawler is served and the title a person sees after navigating cannot
 * drift apart. This file only picks the routes and renders them.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import WebsiteApp, { WEBSITE_PATHS } from '../../src/website/WebsiteApp';
import { routeMeta, titleFor, descriptionFor, type RouteMeta } from '../../src/website/seo';

//  Re-exported so prerender.mjs gets the same two functions the app uses,
//  rather than keeping its own copy of the rule.
export { titleFor, descriptionFor };
export type { RouteMeta };

export function routes(): RouteMeta[] {
  //  WEBSITE_PATHS is the application's own answer to "what is a page",
  //  and it is what the router accepts at run time. Prerendering anything
  //  else would publish a URL the app then refuses, so the set comes from
  //  there and the metadata is looked up against it.
  const out: RouteMeta[] = [];
  const missing: string[] = [];
  for (const path of WEBSITE_PATHS) {
    const meta = routeMeta(path);
    if (!meta || !meta.h1) { missing.push(path); continue; }
    out.push(meta);
  }
  if (missing.length) {
    throw new Error(
      `prerender: no H1 found for ${missing.length} route(s): ${missing.join(', ')}. ` +
      'Every route needs a title for its <head>; add it to the content file, or to INLINE in src/website/seo.ts.',
    );
  }
  return out.sort((a, b) => a.path.localeCompare(b.path));
}

export function renderRoute(path: string): string {
  return renderToStaticMarkup(<WebsiteApp path={path} />);
}
