/**
 * The website's entry point and its path resolver.
 *
 * WHY THERE IS A RESOLVER HERE INSTEAD OF A ROUTER. This project has no
 * routing library, and adding one could not be verified in the environment
 * this was built in — `npm install` cannot reconcile the dependency tree, so a
 * new dependency would be a change nobody could run. The design gives 60 pages
 * real URLs, though, and those URLs have to resolve to something.
 *
 * So: SiteLink renders a real `<a href>` and delegates the click, and this
 * component maps a path to a page. Swapping in react-router later replaces
 * this file and nothing else — the pages, the content and the chrome do not
 * know how navigation happens.
 *
 * NOT MOUNTED IN THE APP YET, deliberately. The live site is still the
 * five-page one under src/pages/. Nothing here is reachable by a visitor
 * until someone wires it into App.tsx, which is a cutover decision rather
 * than a build step.
 */

import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import ProductPage, { type ProductPageContent } from './templates/ProductPage';
import batchRecords from './content/products/batch-records';
import HomePage from './pages/HomePage';
import type { NavigateHandler } from './SiteLink';
import { Band } from './sections';

/**
 * Product pages that exist. One of ten so far; the rest are content files
 * away, since they share ProductPage.
 */
const PRODUCT_PAGES: ProductPageContent[] = [batchRecords];

export interface WebsiteAppProps {
  /** The current path, e.g. "/products/batch-records". */
  path: string;
  onNavigate?: NavigateHandler;
}

/**
 * Shown for a URL the design defines but that has not been built.
 *
 * It says so plainly rather than rendering a 404 or an empty shell. Fifty-nine
 * of the sixty pages are in this state right now, and a site that pretends a
 * page is missing when it simply has not been written yet gives whoever is
 * reviewing the build the wrong picture.
 */
function NotBuiltYet({ path }: { path: string }) {
  return (
    <main>
      <Band tone="navy" className="py-20">
        <p className="font-mono text-xs tracking-[0.6px] text-wb-on-navy-muted">NOT BUILT YET</p>
        <h1 className="mt-4 font-display text-[clamp(28px,3.6vw,40px)] font-semibold leading-tight text-white">
          This page is in the design, not yet in the build.
        </h1>
        <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-wb-on-navy-muted">
          <code className="text-white">{path}</code> is one of the sixty pages specified in the website design.
          The shared chrome and the product template are built; the remaining pages follow.
        </p>
      </Band>
    </main>
  );
}

export default function WebsiteApp({ path, onNavigate }: WebsiteAppProps) {
  //  Trailing slashes are the same page, and "" is the home path.
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const product = PRODUCT_PAGES.find((p) => p.path === clean);
  const isHome = clean === '/' || clean === '';

  return (
    <div className="bg-wb-white font-body text-wb-ink">
      <SiteHeader currentPath={clean} onNavigate={onNavigate} />
      {isHome ? (
        <HomePage onNavigate={onNavigate} />
      ) : product ? (
        <ProductPage content={product} onNavigate={onNavigate} />
      ) : (
        <NotBuiltYet path={clean} />
      )}
      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}
