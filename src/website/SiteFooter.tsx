/**
 * The website footer — Figma "Website — UI", node 571:408
 * (site/footer/desktop).
 *
 * Measured: #0D1933 ground, 120px side padding, 64px top, 28px bottom, 40px
 * between the three bands. The top band is the logo, the tagline (Sora
 * SemiBold 16px white) and the location (Sora Regular 14px #BBC3DB), closed by
 * a 32px-deep rule. Column headings are IBM Plex Mono Medium 12px white with
 * 0.72px tracking; links are Sora Regular 13px/18px #BBC3DB, 11px apart. The
 * bottom bar sits above a second rule with 20px of air.
 *
 * The six columns are NOT hardcoded here — they are NAV_GROUPS, the same data
 * the header's dropdowns read. In the design the footer and the menus list the
 * same pages in the same order, and the cheapest way to keep that true is to
 * make it impossible for them to disagree.
 */

import { NAV_GROUPS, FOOTER_LEGAL, SITE_COPYRIGHT, SITE_LOCATION, SITE_TAGLINE } from './nav';
import SiteLink, { type NavigateHandler } from './SiteLink';

const LOGO = '/criateur-logo-white.svg';

export interface SiteFooterProps {
  onNavigate?: NavigateHandler;
}

export default function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="bg-wb-navy font-body">
      <div className="mx-auto max-w-[1440px] px-5 pb-7 pt-16 lg:px-10 xl:px-[120px]">
        {/* identity band */}
        <div className="flex flex-wrap items-center gap-8 border-b border-wb-rule pb-8">
          <img src={LOGO} alt="Criateur" width={100.8} height={45.645} className="block shrink-0" />
          <p className="min-w-[16ch] flex-1 text-base font-semibold text-wb-on-navy">{SITE_TAGLINE}</p>
          <p className="shrink-0 text-sm text-wb-on-navy-muted">{SITE_LOCATION}</p>
        </div>

        {/* the six groups */}
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:flex xl:justify-between xl:gap-6">
          {NAV_GROUPS.map((g) => (
            <nav key={g.id} aria-labelledby={`footcol-${g.id}`} className="min-w-0">
              <h2
                id={`footcol-${g.id}`}
                className="font-mono text-xs font-medium uppercase tracking-[0.72px] text-wb-on-navy"
              >
                {g.label}
              </h2>
              <ul className="mt-[11px] flex flex-col gap-[11px]">
                {g.items.map((it) => (
                  <li key={it.href}>
                    <SiteLink
                      href={it.href}
                      onNavigate={onNavigate}
                      className="text-[13px] leading-[18px] text-wb-on-navy-muted hover:text-wb-on-navy"
                    >
                      {it.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* legal bar */}
        <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-wb-rule pt-5 text-[13px] text-wb-on-navy-muted">
          <ul className="flex flex-1 flex-wrap items-center gap-5">
            {FOOTER_LEGAL.map((l) => (
              <li key={l.label}>
                <SiteLink href={l.href} onNavigate={onNavigate} className="hover:text-wb-on-navy">
                  {l.label}
                </SiteLink>
              </li>
            ))}
          </ul>
          <p className="shrink-0">{SITE_COPYRIGHT}</p>
        </div>
      </div>
    </footer>
  );
}
