/**
 * The one anchor every website link goes through.
 *
 * WHY THIS EXISTS RATHER THAN A BARE <a>, OR A ROUTER <Link>.
 *
 * This project has no router. The current marketing pages navigate by setting
 * a view key in App state (`setUnauthView('contact')`), which works for five
 * pages and does not survive sixty: the design's own page map gives every page
 * a real URL, and a URL nobody can link to, bookmark or hand to Google is not
 * a URL.
 *
 * So the markup here is always a real `<a href>` carrying the path from
 * WB-SEO, and navigation is delegated. Pass `onNavigate` and a plain left
 * click is intercepted and handed to it; pass nothing and the anchor behaves
 * like an anchor and the browser loads the page. Either way the href is in the
 * DOM, which is what crawlers, screen readers, middle-click, and "copy link
 * address" all actually read.
 *
 * The modifier check matters: ctrl/cmd/shift/alt-click and middle-click must
 * keep their native meaning (new tab, new window, download). Intercepting
 * those is the classic single-page-app regression where "open in new tab"
 * silently stops working.
 */

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';

export type NavigateHandler = (href: string) => void;

export interface SiteLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  onNavigate?: NavigateHandler;
  children: ReactNode;
}

/** True when the click should be left to the browser. */
function isModifiedClick(e: MouseEvent<HTMLAnchorElement>): boolean {
  return (
    e.defaultPrevented ||
    e.button !== 0 || // not a primary-button click
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey
  );
}

export default function SiteLink({ href, onNavigate, children, onClick, ...rest }: SiteLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (!onNavigate || isModifiedClick(e)) return;
    //  An external or protocol-relative target is never ours to intercept.
    if (!href.startsWith('/')) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
