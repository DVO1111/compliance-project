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
import masterFormula from './content/products/master-formula';
import materialsAndLots from './content/products/materials-and-lots';
import deviationsAndCapa from './content/products/deviations-and-capa';
import batchRelease from './content/products/batch-release';
import certificateOfAnalysis from './content/products/certificate-of-analysis';
import documentsAndTraining from './content/products/documents-and-training';
import regulatorySubmissions from './content/products/regulatory-submissions';
import licencesAndRegistrations from './content/products/licences-and-registrations';
import facilityMonitoring from './content/products/facility-monitoring';
import HomePage from './pages/HomePage';
import ProductsIndexPage from './pages/ProductsIndexPage';
import PlatformIndexPage from './pages/PlatformIndexPage';
import LinksIndexPage, { type LinksIndexContent } from './templates/LinksIndexPage';
import PlatformPage, { type PlatformPageContent } from './templates/PlatformPage';
import { LINKS_INDEX_PAGES } from './content/indexes';
import { PLATFORM_PAGES } from './content/platform';
import SolutionPage, { type SolutionPageContent } from './templates/SolutionPage';
import { SOLUTION_PAGES } from './content/solutions';
import IndustryPage, { type IndustryPageContent } from './templates/IndustryPage';
import { INDUSTRY_PAGES } from './content/industries';
import ResourcePage, { type ResourcePageContent } from './templates/ResourcePage';
import { RESOURCE_PAGES } from './content/resources';
import CompanyPage, { type CompanyPageContent } from './templates/CompanyPage';
import { COMPANY_PAGES } from './content/company';
import SignInPage from './pages/SignInPage';
import RequestADemoPage, { type DemoRequest } from './pages/RequestADemoPage';
import { ROUTES } from './nav';
import SiteLink, { type NavigateHandler } from './SiteLink';
import { Band } from './sections';

/** The four section indexes that share one shape. See LinksIndexPage. */
const INDEX_PAGES: LinksIndexContent[] = LINKS_INDEX_PAGES;

/** The nine Platform pages. See PlatformPage. */
const PLATFORM: PlatformPageContent[] = PLATFORM_PAGES;

/** The eight Solutions pages. See SolutionPage. */
const SOLUTIONS: SolutionPageContent[] = SOLUTION_PAGES;

/** The six industry pages. See IndustryPage. */
const INDUSTRIES: IndustryPageContent[] = INDUSTRY_PAGES;

/** The eight Resources pages. See ResourcePage. */
const RESOURCES: ResourcePageContent[] = RESOURCE_PAGES;

/** The eight Company pages. See CompanyPage. */
const COMPANY: CompanyPageContent[] = COMPANY_PAGES;

/**
 * All ten product pages, in the order the Products menu lists them.
 *
 * They share ProductPage, so each is a content file rather than a layout. The
 * order here is the nav's order on purpose: when the eleventh product page is
 * added, the two lists should still read the same way side by side.
 */
const PRODUCT_PAGES: ProductPageContent[] = [
  batchRecords,
  masterFormula,
  materialsAndLots,
  deviationsAndCapa,
  batchRelease,
  certificateOfAnalysis,
  documentsAndTraining,
  regulatorySubmissions,
  licencesAndRegistrations,
  facilityMonitoring,
];

/**
 * Every address this site answers on.
 *
 * EXPORTED SO THE APP CAN ASK. App.tsx decides what a visitor sees from the
 * address, and it needs to know which addresses belong to the website rather
 * than to the product. Deriving the set from the content files means a new
 * page becomes reachable by adding its content and nothing else — there is no
 * second list to keep in step, which is exactly how the old marketing pages
 * and the sign-out destination drifted apart before.
 *
 * `/sign-in` is deliberately NOT here. The design gives the website that
 * address, but the product already owns authentication, and this site must
 * not become a second way in. App routes it to the real sign-in screen.
 */
export const WEBSITE_PATHS: ReadonlySet<string> = new Set<string>([
  '/',
  '/products',
  '/platform',
  ROUTES.requestDemo,
  ...PRODUCT_PAGES.map((p) => p.path),
  ...INDEX_PAGES.map((p) => p.path),
  ...PLATFORM.map((p) => p.path),
  ...SOLUTIONS.map((p) => p.path),
  ...INDUSTRIES.map((p) => p.path),
  ...RESOURCES.map((p) => p.path),
  ...COMPANY.map((p) => p.path),
]);

/** Whether the website answers on this path. Pass an `appPath()` result. */
export function isWebsitePath(path: string): boolean {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return WEBSITE_PATHS.has(clean === '' ? '/' : clean);
}

export interface WebsiteAppProps {
  /** The current path, e.g. "/products/batch-records". */
  path: string;
  onNavigate?: NavigateHandler;
  /**
   * Delivers a demo request. Supplied by the app, which has a database to
   * put it in; absent in the standalone preview, where the form says so
   * rather than pretending.
   */
  onRequestDemo?: (request: DemoRequest) => Promise<void>;
}

/**
 * Shown for an address this site does not have.
 *
 * THIS USED TO SAY "not built yet", which was true while the site was being
 * built and is now false. Every page the design defines exists, so an
 * unmatched address is a wrong address — a typo, or a link to something that
 * never existed — and telling that visitor the page is coming soon would be
 * a plain untruth. It says what happened and offers the way back instead.
 */
function NotFound({ path, onNavigate }: { path: string; onNavigate?: NavigateHandler }) {
  return (
    <main>
      <Band tone="navy" className="py-20">
        <p className="font-mono text-xs tracking-[0.6px] text-wb-on-navy-muted">PAGE NOT FOUND</p>
        <h1 className="mt-4 font-display text-[clamp(28px,3.6vw,40px)] font-semibold leading-tight text-white">
          There is no page at this address.
        </h1>
        <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-wb-on-navy-muted">
          <code className="text-white">{path}</code> does not match anything on this site. It may
          have been mistyped, or linked from somewhere out of date.
        </p>
        <div className="mt-8 flex flex-wrap gap-5">
          <SiteLink
            href={ROUTES.home}
            onNavigate={onNavigate}
            className="text-[15px] font-semibold text-wb-mint hover:text-white"
          >
            Go to the home page <span aria-hidden="true">→</span>
          </SiteLink>
          <SiteLink
            href="/products"
            onNavigate={onNavigate}
            className="text-[15px] font-semibold text-wb-mint hover:text-white"
          >
            See the products <span aria-hidden="true">→</span>
          </SiteLink>
        </div>
      </Band>
    </main>
  );
}

export default function WebsiteApp({ path, onNavigate, onRequestDemo }: WebsiteAppProps) {
  //  Trailing slashes are the same page, and "" is the home path.
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const product = PRODUCT_PAGES.find((p) => p.path === clean);
  const index = INDEX_PAGES.find((p) => p.path === clean);
  const platform = PLATFORM.find((p) => p.path === clean);
  const solution = SOLUTIONS.find((p) => p.path === clean);
  const industry = INDUSTRIES.find((p) => p.path === clean);
  const resource = RESOURCES.find((p) => p.path === clean);
  const company = COMPANY.find((p) => p.path === clean);
  const isHome = clean === '/' || clean === '';

  return (
    <div className="bg-wb-white font-body text-wb-ink">
      <SiteHeader currentPath={clean} onNavigate={onNavigate} />
      {isHome ? (
        <HomePage onNavigate={onNavigate} />
      ) : clean === '/products' ? (
        <ProductsIndexPage onNavigate={onNavigate} />
      ) : clean === ROUTES.signIn ? (
        <SignInPage onNavigate={onNavigate} />
      ) : clean === ROUTES.requestDemo ? (
        <RequestADemoPage onNavigate={onNavigate} onSubmit={onRequestDemo} />
      ) : clean === '/platform' ? (
        <PlatformIndexPage onNavigate={onNavigate} />
      ) : index ? (
        <LinksIndexPage content={index} onNavigate={onNavigate} />
      ) : product ? (
        <ProductPage content={product} onNavigate={onNavigate} />
      ) : platform ? (
        <PlatformPage content={platform} onNavigate={onNavigate} />
      ) : solution ? (
        <SolutionPage content={solution} onNavigate={onNavigate} />
      ) : industry ? (
        <IndustryPage content={industry} onNavigate={onNavigate} />
      ) : resource ? (
        <ResourcePage content={resource} onNavigate={onNavigate} />
      ) : company ? (
        <CompanyPage content={company} onNavigate={onNavigate} />
      ) : (
        <NotFound path={clean} onNavigate={onNavigate} />
      )}
      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}
