/**
 * The page bands.
 *
 * Every page in "Website — UI" is a stack of full-bleed bands over a 1200px
 * content column inside 120px gutters. The bands below are the ones shared
 * across page types; a template composes them and supplies the content.
 *
 * The section structures came out of the design's own frames:
 *
 *   Product  (×10)  Hero │ The problem        │ How it works │ Related │ Closing
 *   Platform (×9)   Hero │                    │ How it works │ Related │ Closing
 *   Solution (×8)   Hero │ Situation & change │ How it works │ What you can show │ Related │ Closing
 *   Industry (×6)   Hero │ What you answer to │ What Criateur does │ Related │ Closing
 *
 * So Hero, Related and Closing are on all four, which is why they live here
 * rather than inside ProductPage.
 *
 * MEASURED VALUES. The hero is node 575:996 read through the Figma MCP: navy
 * ground, 1200px column, 64px gutter between copy and visual, 56px of top
 * padding, H1 Bricolage SemiBold 44/50 at -0.44px tracking, standfirst Sora
 * 20/30 in #BBC3DB, breadcrumb IBM Plex Mono 12. The band grounds were
 * sampled off the rendered page: problem and related #FFFFFF, how-it-works
 * #FBF9F5, closing #3E7A41.
 */

import type { ReactNode } from 'react';
import SiteLink, { type NavigateHandler } from './SiteLink';
import { ROUTES, type WebsiteLink } from './nav';

/** The 1200px column inside 120px gutters, collapsing on small screens. */
export function Band({
  children,
  className = '',
  tone = 'white',
}: {
  children: ReactNode;
  className?: string;
  tone?: 'white' | 'cream' | 'navy' | 'green';
}) {
  const grounds = {
    white: 'bg-wb-white',
    cream: 'bg-wb-cream',
    navy: 'bg-wb-navy',
    green: 'bg-wb-green',
  } as const;
  return (
    <section className={`${grounds[tone]} ${className}`}>
      <div className="mx-auto w-full max-w-[1200px] px-5 lg:px-10 xl:px-0">{children}</div>
    </section>
  );
}

/** The green "Request a Demo" button, as specified on every page. */
export function DemoButton({
  onNavigate,
  tone = 'green',
}: {
  onNavigate?: NavigateHandler;
  tone?: 'green' | 'onGreen';
}) {
  const style =
    tone === 'green'
      ? 'bg-wb-green text-white hover:bg-wb-green-hover'
      : 'bg-white text-wb-green hover:bg-wb-cream';
  return (
    <SiteLink
      href={ROUTES.requestDemo}
      onNavigate={onNavigate}
      className={`inline-block rounded-lg px-[22px] py-3.5 text-[15px] font-semibold ${style}`}
    >
      Request a Demo
    </SiteLink>
  );
}

export interface StatusNote {
  /** Always "STATUS" in the design, but kept as data so a page can differ. */
  label: string;
  /** e.g. "In build. Shown in the pilot from November." */
  detail: string;
}

export interface HeroContent {
  breadcrumb: WebsiteLink[];
  /** The page's single H1. WB-SEO assigns exactly one per page. */
  title: string;
  standfirst: string;
  status?: StatusNote;
  visual?: { src: string; alt: string };
}

/**
 * The page hero.
 *
 * THE STATUS NOTE IS NOT DECORATION. "In build. Shown in the pilot from
 * November." sits directly beneath the standfirst on a marketing page, which
 * is the company's stated principle — "We state exactly what is built, what is
 * in progress, and what isn't" — rendered where a visitor cannot miss it.
 * Treat it as load-bearing copy: if a page has one, it ships with one.
 */
export function PageHero({
  content,
  onNavigate,
}: {
  content: HeroContent;
  onNavigate?: NavigateHandler;
}) {
  const { breadcrumb, title, standfirst, status, visual } = content;
  return (
    <Band tone="navy" className="pt-14">
      <div className="flex flex-col items-center gap-16 lg:flex-row">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-5">
          {breadcrumb.length > 0 && (
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-xs">
                {breadcrumb.map((c, i) => {
                  const last = i === breadcrumb.length - 1;
                  return (
                    <li key={c.href} className="flex items-center gap-2">
                      {last ? (
                        <span className="text-white" aria-current="page">{c.label}</span>
                      ) : (
                        <>
                          {/*  The hit area is grown with a pseudo-element
                              rather than padding: a 12px mono breadcrumb is a
                              16px-tall tap target on a phone, and padding here
                              would push the hero's layout around to fix it. */}
                          <SiteLink
                            href={c.href}
                            onNavigate={onNavigate}
                            className="relative text-wb-on-navy-muted after:absolute after:inset-x-0 after:-inset-y-3 after:content-[''] hover:text-white"
                          >
                            {c.label}
                          </SiteLink>
                          <span aria-hidden="true" className="text-wb-on-navy-muted">/</span>
                        </>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

          <h1 className="font-display text-[clamp(32px,4.2vw,44px)] font-semibold leading-[1.14] tracking-[-0.44px] text-white">
            {title}
          </h1>

          <p className="text-[clamp(17px,2vw,20px)] leading-[1.5] text-wb-on-navy-muted">{standfirst}</p>

          {status && (
            <div className="flex w-full items-start gap-3">
              <img src="/website/status-icon.svg" alt="" aria-hidden="true" width={12} height={16} className="mt-0.5 shrink-0" />
              <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
                <p className="font-mono text-[10px] font-medium tracking-[0.6px] text-wb-on-navy-muted">{status.label}</p>
                <p className="text-sm font-semibold leading-5 text-white">{status.detail}</p>
              </div>
            </div>
          )}

          <DemoButton onNavigate={onNavigate} />
        </div>

        {visual && (
          <div className="w-full shrink-0 lg:w-[640px]">
            {/*  The design frames every hero shot in a tablet bezel: #080C16
                with a translucent border and a 22px radius, the screen inset
                11px at a 12px radius. */}
            <div className="overflow-hidden rounded-[22px] border border-[rgba(187,195,219,0.3)] bg-[#080c16] p-[11px]">
              <img src={visual.src} alt={visual.alt} className="block w-full rounded-[12px]" />
            </div>
          </div>
        )}
      </div>
    </Band>
  );
}

/**
 * A two-column prose band: a short label on the left, the statement and its
 * explanation on the right. The product pages call it "The problem"; the
 * industry pages call it "What you answer to". Same shape, different label,
 * so it takes both as data.
 */
export function StatementBand({
  label,
  headingLines,
  body,
}: {
  label: string;
  headingLines: string[];
  body: string;
}) {
  return (
    <Band tone="white" className="py-20">
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
        {/*  315 + the 64px gap puts the statement's first character 379px into
            the content column, which is where the design sets it. Measured off
            the frame rather than chosen: the label column and the gap are the
            only thing establishing this page's left axis. */}
        <h2 className="w-full shrink-0 text-lg font-semibold text-wb-ink lg:w-[315px]">{label}</h2>
        <div className="min-w-0 flex-1">
          {headingLines.map((line) => (
            <p key={line} className="mb-3 text-xl font-semibold leading-snug text-wb-ink last:mb-5">
              {line}
            </p>
          ))}
          <p className="max-w-[62ch] leading-relaxed text-wb-body">{body}</p>
        </div>
      </div>
    </Band>
  );
}

export interface HowItWorksRow {
  title: string;
  paras: string[];
}

/**
 * The cream band carrying the mechanism, as a definition list.
 *
 * `<dl>` rather than a grid of divs: every row is a term and its description,
 * which is what a definition list is for, and it survives being read aloud in
 * a way that two unrelated columns do not.
 */
export function HowItWorksBand({ heading, rows }: { heading: string; rows: HowItWorksRow[] }) {
  return (
    <Band tone="cream" className="py-20">
      <h2 className="font-display text-[clamp(28px,3.4vw,36px)] font-semibold leading-tight text-wb-ink">{heading}</h2>
      <dl className="mt-10">
        {rows.map((r) => (
          <div
            key={r.title}
            className="flex flex-col gap-3 border-t border-black/10 py-6 last:border-b lg:flex-row lg:gap-16"
          >
            <dt className="w-full shrink-0 text-[15px] font-semibold text-wb-ink lg:w-[367px]">{r.title}</dt>
            <dd className="m-0 min-w-0 flex-1 space-y-3">
              {r.paras.map((p) => (
                <p key={p} className="max-w-[70ch] text-[15px] leading-relaxed text-wb-body">
                  {p}
                </p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Band>
  );
}

export interface RelatedContent {
  connectsTo: WebsiteLink[];
  /** What the customer sets up themselves. */
  configure: string;
  /** What this release deliberately does NOT do. */
  notYet: string;
}

/**
 * "Connects to / What you configure / Not yet".
 *
 * THE THIRD COLUMN IS THE POINT. A marketing page that names what the product
 * does not do, in the same type size as what it does, is unusual and is the
 * company's stated principle in practice. It is not an optional field and it
 * is not small print: do not drop it, shrink it, or move it below the fold
 * because a page feels negative.
 */
export function RelatedBand({
  content,
  onNavigate,
}: {
  content: RelatedContent;
  onNavigate?: NavigateHandler;
}) {
  return (
    <Band tone="white" className="py-20">
      <div className="grid gap-10 md:grid-cols-3 md:gap-8">
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold text-wb-ink">Connects to</h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {content.connectsTo.map((l) => (
              <li key={l.href}>
                <SiteLink
                  href={l.href}
                  onNavigate={onNavigate}
                  className="relative inline-block text-[13px] font-semibold text-wb-ink after:absolute after:inset-x-0 after:-inset-y-[9px] after:content-[''] hover:text-wb-green"
                >
                  {l.label} <span aria-hidden="true">→</span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold text-wb-ink">What you configure</h2>
          <p className="mt-4 text-[13px] leading-relaxed text-wb-body">{content.configure}</p>
        </div>
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold text-wb-ink">Not yet</h2>
          <p className="mt-4 text-[13px] leading-relaxed text-wb-body">{content.notYet}</p>
        </div>
      </div>
    </Band>
  );
}

/**
 * The closing band.
 *
 * NO PROPS BY DESIGN. The copy is byte-identical on every page type checked —
 * product, platform, solution and industry all end with the same two lines and
 * the same button. Making it configurable would invite the six variants the
 * design deliberately does not have.
 */
export function ClosingBand({ onNavigate }: { onNavigate?: NavigateHandler }) {
  return (
    <Band tone="green" className="py-16">
      <h2 className="max-w-[1040px] font-display text-[clamp(26px,3.2vw,34px)] font-semibold leading-tight text-white">
        See the chain walked, from material arrival to certificate.
      </h2>
      <p className="mt-4 text-[17px] text-white/90">Twenty minutes. Your questions. Our system.</p>
      <div className="mt-8">
        <DemoButton onNavigate={onNavigate} tone="onGreen" />
      </div>
    </Band>
  );
}
