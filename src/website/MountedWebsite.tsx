/**
 * The marketing website, mounted inside the application.
 *
 * App decides WHETHER the website is showing; this owns everything about
 * HOW, so the cutover added one branch to App rather than a router.
 *
 * WHAT IT DOES THAT THE STANDALONE PREVIEW DOES NOT
 *
 *  1. Real addresses. Links push history and Back works, so /platform/audit-
 *     trail is a page somebody can send to a colleague, and it survives a
 *     refresh: Netlify serves index.html for unknown paths (netlify.toml's
 *     SPA fallback) and the Pages workflow copies index.html to 404.html for
 *     the same reason. Both were already in place for the product's own
 *     addresses; the website inherits them.
 *
 *     Addresses go through appUrl/appPath rather than being used raw, so a
 *     deploy served under a prefix — a Pages project site is at
 *     /<repo>/ — gets the prefix on the way out and has it stripped on the
 *     way back in.
 *
 *  2. A working demo form. The website's one piece of functionality is the
 *     Request a Demo form, and here it reaches the same waitlist the old
 *     marketing pages wrote to.
 *
 * ON `source: 'home'` BELOW. WaitlistSource is a fixed set — home, platform,
 * who-its-for, about, contact — matching what the database accepts. There is
 * no 'request-a-demo' member, and inventing one would mean a migration to a
 * production table for a label. The request is distinguished by `intent:
 * 'demo'` instead, which is what that field is for. If the attribution ever
 * needs to be exact, add the source value and the migration together.
 */

import { useCallback, useEffect, useState } from 'react';
import WebsiteApp, { isWebsitePath } from './WebsiteApp';
import { applyHead } from './seo';
import type { DemoRequest } from './pages/RequestADemoPage';
import { appPath, appUrl } from '../lib/routing';
import { submitWaitlist } from '../lib/waitlist';

export default function MountedWebsite({
  onLeave,
}: {
  /**
   * Called for a link the website does NOT own — in practice '/sign-in',
   * which every page's header points at and which the product answers.
   *
   * Without this the header's Sign In would navigate the website to an
   * address it has no page for, and the visitor would get "not built yet"
   * where the sign-in form should be. The website cannot simply render one
   * itself: that is the second authentication path this whole arrangement
   * exists to avoid.
   */
  onLeave: (path: string) => void;
}) {
  const [path, setPath] = useState(() => appPath());

  //  The address can change without this component asking: the browser's
  //  Back button, or App sending the visitor somewhere.
  useEffect(() => {
    const onPop = () => setPath(appPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  //  THE HEAD FOLLOWS THE ROUTE.
  //
  //  On first load it is already right — the prerender wrote it into the
  //  file that was served, and this sets the same values again. It earns
  //  its place from the second page onwards: a click changes the URL
  //  without fetching anything, so without this the tab, the history
  //  entry and the canonical all still describe the page the visitor
  //  arrived on. Crawlers are served the prerendered file and never reach
  //  this path; it is the person, their history and anything reading the
  //  document that this is for.
  useEffect(() => {
    applyHead(path);
  }, [path]);

  const go = useCallback((href: string) => {
    try {
      window.history.pushState({}, '', appUrl(href));
    } catch {
      /*  No history in this context. The page still changes; only the
          address bar and the Back button are lost, which is better than
          refusing to navigate at all. */
    }
    setPath(appPath(href));
    window.scrollTo(0, 0);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      if (!isWebsitePath(href)) {
        onLeave(href);
        return;
      }
      go(href);
    },
    [go, onLeave],
  );

  const requestDemo = useCallback(async (request: DemoRequest) => {
    const result = await submitWaitlist({
      source: 'home',
      intent: 'demo',
      email: request.workEmail,
      fullName: request.fullName || null,
      company: request.company || null,
      role: request.role || null,
      industry: request.industry || null,
      notes: request.interest || null,
    });
    //  Throwing is how RequestADemoPage knows to keep the form up and show
    //  the reason. Returning quietly would show a thank-you for a request
    //  that was never recorded.
    if (!result.ok) throw new Error(result.message);
  }, []);

  return <WebsiteApp path={path} onNavigate={navigate} onRequestDemo={requestDemo} />;
}
