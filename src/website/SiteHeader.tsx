/**
 * The website header — Figma "Website — UI", node 571:344 (site/header/desktop)
 * with the six open states WB-N01 … WB-N06.
 *
 * Measured, not estimated: the bar is #0D1933 with 120px side padding, 14px
 * vertical, 28px between its parts. Each trigger is Sora SemiBold 14px white
 * in a 10×7 pill with a 6px gap to its chevron. The demo button is #3E7A41,
 * 22×14, 8px radius, Sora SemiBold 15px. The open panel is pure white with a
 * cream (#FBF9F5) hover card, a green (#3E7A41) mono eyebrow and #6E6E73
 * descriptions; the open trigger takes a #1B284A pill and a mint (#8FD196)
 * label. The panel colours were sampled off the rendered frame pixel by pixel
 * because the file carries no Figma variables.
 *
 * ONE KNOWN DEVIATION. The design's open-state chevron is mint; its exported
 * asset (chevron-up.svg) comes out with opacity="0" — it is the hidden half of
 * a closed/open component pair and renders nothing at all. Rather than ship an
 * invisible file or redraw the artwork, the open state rotates chevron-down,
 * which keeps its #BBC3DB stroke. The arrow therefore points correctly but is
 * grey where the design has it mint. Swap it the moment a visible asset
 * exists; it is the only place this header knowingly differs.
 *
 * ACCESSIBILITY IS NOT DECORATION HERE. The triggers are real buttons with
 * aria-expanded and aria-controls, Escape closes and returns focus to the
 * trigger, a click outside closes, and focus leaving the header closes. A
 * hover-only mega menu is unusable by keyboard and on touch, which is most of
 * this site's audience on a plant floor.
 */

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  NAV_GROUPS,
  ROUTES,
  type NavGroup,
} from './nav';
import SiteLink, { type NavigateHandler } from './SiteLink';

const LOGO = '/criateur-logo-white.svg';
const CHEVRON = '/website/chevron-down.svg';

export interface SiteHeaderProps {
  /** Current path, so the active group can be marked. */
  currentPath?: string;
  onNavigate?: NavigateHandler;
}

export default function SiteHeader({ currentPath, onNavigate }: SiteHeaderProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelIdBase = useId();

  const close = useCallback((restoreFocusTo?: string) => {
    setOpenId(null);
    if (restoreFocusTo) triggerRefs.current[restoreFocusTo]?.focus();
  }, []);

  //  Escape closes the open menu wherever focus is, and hands focus back to
  //  the trigger that opened it.
  useEffect(() => {
    if (!openId && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (openId) close(openId);
      setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openId, mobileOpen, close]);

  //  A click anywhere outside the header closes it. Pointerdown rather than
  //  click, so the menu is gone before the click lands on what was underneath.
  useEffect(() => {
    if (!openId) return;
    const onDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenId(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [openId]);

  const navigate = (href: string) => {
    setOpenId(null);
    setMobileOpen(false);
    onNavigate?.(href);
  };

  const groupIsActive = (g: NavGroup) =>
    currentPath === g.href || (currentPath?.startsWith(g.href + '/') ?? false);

  return (
    <header
      ref={headerRef}
      className="relative z-50 bg-wb-navy font-body"
      //  Focus moving right out of the header closes the menu. Without this a
      //  keyboard user tabs past the last item and leaves the panel hanging.
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenId(null);
      }}
    >
      {/*
        The bar is shorter on a phone than on a desktop, and both numbers are
        the design's: 58px tall with an 84x38 logo and a 16px gutter in
        WB-N07-M, against 73.6 with a 100.8x45.645 logo on the 1440 frames. The
        height is set on the row rather than through padding because the menu
        trigger is a 44px tap target — larger than the logo — so padding alone
        would make the phone bar 64 tall and miss the design by six pixels.
      */}
      <div className="mx-auto flex h-[58px] max-w-[1440px] items-center gap-7 px-4 lg:h-auto lg:px-10 lg:py-3.5 xl:px-[120px]">
        <SiteLink href={ROUTES.home} onNavigate={navigate} aria-label="Criateur — home" className="shrink-0">
          <img
            src={LOGO}
            alt="Criateur"
            width={100.8}
            height={45.645}
            className="block h-[38px] w-[84px] lg:h-[45.645px] lg:w-[100.8px]"
          />
        </SiteLink>

        {/* desktop nav */}
        <nav aria-label="Main" className="hidden min-w-0 flex-1 items-center gap-0.5 pl-2.5 xl:flex">
          {NAV_GROUPS.map((g) => {
            const open = openId === g.id;
            const panelId = `${panelIdBase}-${g.id}`;
            return (
              <button
                key={g.id}
                type="button"
                ref={(el) => { triggerRefs.current[g.id] = el; }}
                aria-expanded={open}
                aria-controls={panelId}
                aria-current={groupIsActive(g) ? 'true' : undefined}
                onClick={() => setOpenId(open ? null : g.id)}
                className={[
                  'flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-[7px] text-sm font-semibold transition-colors',
                  open ? 'bg-wb-navy-raised text-wb-mint' : 'text-wb-on-navy hover:bg-wb-navy-raised',
                ].join(' ')}
              >
                {g.label}
                <img
                  src={CHEVRON}
                  alt=""
                  aria-hidden="true"
                  width={9}
                  height={6}
                  className={open ? 'rotate-180 transition-transform' : 'transition-transform'}
                />
              </button>
            );
          })}
        </nav>

        <div className="ml-auto hidden items-center gap-7 xl:flex">
          <SiteLink
            href={ROUTES.signIn}
            onNavigate={navigate}
            className="shrink-0 text-sm font-semibold text-wb-on-navy hover:text-wb-mint"
          >
            Sign In
          </SiteLink>
          <SiteLink
            href={ROUTES.requestDemo}
            onNavigate={navigate}
            className="shrink-0 rounded-lg bg-wb-green px-[22px] py-3.5 text-[15px] font-semibold text-white hover:bg-wb-green-hover"
          >
            Request a Demo
          </SiteLink>
        </div>

        {/* mobile trigger */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls={`${panelIdBase}-mobile`}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((v) => !v)}
          className="ml-auto grid h-11 w-11 place-items-center rounded-lg text-wb-on-navy hover:bg-wb-navy-raised xl:hidden"
        >
          <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
            {mobileOpen ? (
              <path d="M2 2l18 12M20 2L2 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M0 1h22M0 8h22M0 15h22" stroke="currentColor" strokeWidth="1.8" />
            )}
          </svg>
        </button>
      </div>

      {/* desktop dropdown panel
          Only the open group is rendered. The earlier version rendered all six
          and hid them with the `hidden` attribute plus `lg:block` — but a
          Tailwind display class outranks the UA stylesheet's [hidden], so at
          lg every panel was visible, stacked, and the last one in the DOM
          (Company) painted over whichever menu you actually opened. */}
      {NAV_GROUPS.filter((g) => g.id === openId).map((g) => {
        const panelId = `${panelIdBase}-${g.id}`;
        return (
          <div
            key={g.id}
            id={panelId}
            className="absolute inset-x-0 top-full hidden border-b border-black/5 bg-wb-white shadow-[0_18px_40px_rgba(13,25,51,0.12)] xl:block"
          >
            <div className="mx-auto flex max-w-[1440px] gap-10 px-10 py-11 xl:px-[120px]">
              <div className="w-[280px] shrink-0">
                <p className="font-mono text-xs font-medium tracking-[0.72px] text-wb-green">{g.eyebrow}</p>
                <h2 className="mt-3 font-display text-[28px] leading-tight text-wb-ink">{g.heading}</h2>
                <SiteLink
                  href={g.href}
                  onNavigate={navigate}
                  className="mt-5 inline-block text-sm font-semibold text-wb-green hover:underline"
                >
                  All {g.label.toLowerCase()} →
                </SiteLink>
              </div>
              <ul className="grid min-w-0 flex-1 grid-cols-2 gap-x-6 gap-y-1">
                {g.items.map((it) => (
                  <li key={it.href} className="min-w-0">
                    <SiteLink
                      href={it.href}
                      onNavigate={navigate}
                      className="block rounded-[10px] px-3.5 py-3 hover:bg-wb-cream"
                    >
                      <span className="block text-[15px] font-semibold text-wb-ink">{it.label}</span>
                      {it.blurb && (
                        <span className="mt-1 block text-[13px] leading-snug text-wb-ink-muted">{it.blurb}</span>
                      )}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}

      {/*
        THE PHONE MENU IS A WHITE SHEET, NOT A CONTINUATION OF THE NAVY BAR.
        WB-N07-M draws the panel #FFFFFF with navy headings and grey
        descriptions, and the bar above it stays navy. Building it as an
        extension of the header is the obvious thing to do and it is wrong.

        Each heading carries the rule BELOW itself, which is why the border is
        on the button rather than the group: in the design the hairline
        separates "Products" from its own items, not one group from the next.

        The items show their blurb. It is the same `blurb` the desktop dropdown
        uses — the designer's copy, already in nav.ts — and leaving it out was
        the single biggest difference from the design frame.
      */}
      <div id={`${panelIdBase}-mobile`} hidden={!mobileOpen} className="bg-wb-white xl:hidden">
        <nav
          aria-label="Main"
          className="max-h-[calc(100dvh-58px)] overflow-y-auto px-4 pb-5 pt-3 lg:max-h-[calc(100dvh-74px)]"
        >
          {NAV_GROUPS.map((g) => {
            const expanded = mobileGroup === g.id;
            return (
              <div key={g.id}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setMobileGroup(expanded ? null : g.id)}
                  className="flex min-h-[57px] w-full items-center justify-between gap-3 border-b border-wb-rule-on-white text-left text-[19px] font-semibold text-wb-ink"
                >
                  {g.label}
                  {/*
                    Not the shared chevron file: that one has stroke="#BBC3DB"
                    baked in for a navy ground and all but disappears on white.
                    Inline, it takes currentColor and follows the heading.
                  */}
                  <svg
                    width={13}
                    height={8}
                    viewBox="0 0 9.06 5.59"
                    fill="none"
                    aria-hidden="true"
                    className={expanded ? 'rotate-180 transition-transform' : 'transition-transform'}
                  >
                    <path d="M0.53 0.53L4.53 4.53L8.53 0.53" stroke="currentColor" strokeWidth={1.5} />
                  </svg>
                </button>
                {expanded && (
                  <ul className="pb-3 pt-3">
                    <li>
                      <SiteLink
                        href={g.href}
                        onNavigate={navigate}
                        className="block py-[5px] text-[15px] font-semibold leading-[20px] text-wb-green"
                      >
                        All {g.label.toLowerCase()}
                      </SiteLink>
                    </li>
                    {g.items.map((it) => (
                      <li key={it.href}>
                        {/*
                          20px leading on both lines, 5px above and below. The
                          design puts each item on a 51px pitch; the browser
                          default of 1.5 makes it 68 and the list runs a third
                          of a screen longer than the frame.
                        */}
                        <SiteLink
                          href={it.href}
                          onNavigate={navigate}
                          className="block py-[5px]"
                        >
                          <span className="block text-[15px] font-semibold leading-[20px] text-wb-ink">
                            {it.label}
                          </span>
                          {it.blurb && (
                            <span className="block text-[13px] leading-[20px] text-wb-ink-muted">
                              {it.blurb}
                            </span>
                          )}
                        </SiteLink>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}

          {/*
            Both are buttons the full width of the sheet, 10px apart. Sign In
            is outlined, not a bare text link: a 1px #0D1933 border, measured
            off the frame, so it reads as the second action rather than as
            small print under the first.
          */}
          <div className="mt-5 flex flex-col gap-2.5 pb-2">
            <SiteLink
              href={ROUTES.requestDemo}
              onNavigate={navigate}
              className="rounded-lg bg-wb-green px-[22px] py-3.5 text-center text-[15px] font-semibold text-white"
            >
              Request a Demo
            </SiteLink>
            <SiteLink
              href={ROUTES.signIn}
              onNavigate={navigate}
              className="rounded-lg border border-wb-ink px-[22px] py-3.5 text-center text-[15px] font-semibold text-wb-ink"
            >
              Sign In
            </SiteLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
