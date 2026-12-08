/**
 * The current path, with the site's base prefix removed.
 *
 * WHY THIS EXISTS. The app reads window.location.pathname directly to
 * decide between the sign-in screen, the onboarding hub and the invite
 * flow. That works while the site is served from the root, and breaks
 * silently the moment it is not: on a GitHub Pages project site the
 * same screen is at /compliance-project/onboarding, the comparison
 * against '/onboarding' fails, and the visitor lands on the marketing
 * page with no error anywhere.
 *
 * Vite writes the base it built with into import.meta.env.BASE_URL, so
 * the prefix is known at runtime and can be stripped once, here, rather
 * than remembered at four call sites.
 */

/** The base the bundle was built with, normalised to start and end with
 *  a slash: '/' at the root, '/compliance-project/' on a project site. */
export function basePath(): string {
  const raw = (import.meta as any)?.env?.BASE_URL ?? '/';
  const withLead = raw.startsWith('/') ? raw : `/${raw}`;
  return withLead.endsWith('/') ? withLead : `${withLead}/`;
}

/**
 * The path within the app: lower-cased, no trailing slash, no base
 * prefix. '/' when at the app's root.
 *
 *   base '/'                    /onboarding/  → '/onboarding'
 *   base '/compliance-project/' /compliance-project/onboarding → '/onboarding'
 */
export function appPath(pathname?: string): string {
  let path: string;
  try {
    path = (pathname ?? window.location.pathname).toLowerCase();
  } catch {
    return '/';
  }

  const base = basePath().toLowerCase();
  if (base !== '/' && (path === base.slice(0, -1) || path.startsWith(base))) {
    path = path.slice(base.length - 1);
  }

  //  Trailing slashes are stripped so '/onboarding/' and '/onboarding'
  //  are the same route; the root stays '/' rather than becoming ''.
  const trimmed = path.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

/**
 * The addresses that show the sign-in screen to a signed-out visitor.
 *
 * DECLARED HERE because two files have to agree about it and neither
 * owns the other: App chooses what a signed-out visitor sees by testing
 * the address against this list, and signOut sets the address to
 * SIGN_OUT_DESTINATION on the way out. When those two drifted apart the
 * failure was silent — signing out put people on the marketing landing
 * page, with nothing logged and nothing to suggest the way back in was
 * a URL they had to know to type.
 */
/*  '/sign-in' is here because the WEBSITE links to it.
 *
 *  The website design gives sign-in that address and the header points at
 *  it on all 58 pages. The product's own sign-in has always been /login.
 *  Rather than have the website render a second sign-in form — a second way
 *  into the product, with its own idea of what authentication means — the
 *  address is claimed by the product and answered by the real screen.
 *  src/website/WebsiteApp.tsx keeps '/sign-in' out of WEBSITE_PATHS for the
 *  same reason. */
export const SIGN_IN_PATHS = ['/portal', '/login', '/sign-in'] as const;

/** Where signing out leaves you. It must be one of SIGN_IN_PATHS, which
 *  is asserted in the routing tests rather than left to a reviewer. */
export const SIGN_OUT_DESTINATION = '/login';

/**
 * The workspace's own address, and where signing in leaves you.
 *
 * The app routes by state rather than by URL, so most pages have no
 * address of their own. The workspace needs one anyway, for the same
 * reason /onboarding does: without it, signing in left the bar reading
 * /login while the dashboard was on screen — so the address named the
 * screen you had just left, a reload looked like a sign-in page, and
 * the one URL worth bookmarking did not exist.
 */
export const WORKSPACE_PATH = '/dashboard';

/**
 * Addresses that belong to the PRODUCT rather than to the website.
 *
 * A signed-out visitor at one of these is shown the sign-in screen, not
 * the marketing page: they asked for the workspace, and the answer to
 * "you need an account for that" is the way to get in, not a brochure.
 * "/" is deliberately not here — the front door stays the website for
 * everybody, signed in or not.
 */
export function isProductPath(path: string): boolean {
  return (SIGN_IN_PATHS as readonly string[]).includes(path) || path === WORKSPACE_PATH;
}

/** An in-app path as a URL the browser can be sent to, base included. */
export function appUrl(path: string): string {
  const base = basePath();
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${clean}`;
}
