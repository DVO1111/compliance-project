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
 * padding, H1 SemiBold 44/50 at -0.44px tracking, standfirst Sora
 * 20/30 in #BBC3DB, breadcrumb IBM Plex Mono 12. The band grounds were
 * sampled off the rendered page: problem and related #FFFFFF, how-it-works
 * #FBF9F5, closing #3E7A41.
 *
 * THE H1 WAS BRICOLAGE GROTESQUE when those values were measured; the
 * design has since moved every heading onto Sora. The SIZES above still
 * hold — only the family moved — but the -0.44px tracking was read off
 * Bricolage, and Sora is the wider face. It has not been re-measured
 * against the updated frames, so treat the tracking as inherited rather
 * than confirmed.
 */

import { Fragment, type ReactNode } from 'react';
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
  /** Optional: the Company index (WB-C00) has a title and no standfirst. */
  standfirst?: string;
  status?: StatusNote;
  visual?: { src: string; alt: string };
  /**
   * A hero visual drawn in markup rather than exported as an image.
   *
   * Only WB-L09 needs this. Thirty-six of the thirty-seven hero visuals in
   * the design are a placeholder rectangle standing in for an app screen, so
   * they become images; L09's is a real diagram built from frames and text —
   * two company cards, the second marked "Acting as the attacker" — which is
   * better as markup than as a picture of markup: it stays legible when
   * zoomed, reads aloud, and reflows on a phone.
   *
   * Rendered in place of `visual`, inside the same tablet frame.
   */
  visualNode?: ReactNode;
  /**
   * Whether the hero carries the Request a Demo button. True everywhere the
   * design puts one, which is most pages — but NOT the Resources or Company
   * indexes (WB-R00, WB-C00), whose heroes are shorter for exactly that
   * reason. Both pages still end with the closing band's button, so the call
   * to action is not lost; it is just not repeated at the top of a page whose
   * job is to point somewhere else.
   */
  demo?: boolean;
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
  const { breadcrumb, title, standfirst, status, visual, visualNode, demo = true } = content;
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

          {/*
            39/29 RATHER THAN 44/32, BECAUSE THE FACE CHANGED. Those were
            measured off the Bricolage frames; Sora is 11.1% wider at this
            size, and at 44px sixteen of the fifty-seven headings wrapped to
            one more line than they were drawn with. The sizes come down by
            about the same proportion the face grew, so the line counts are
            the ones in the design.

            Not guessed: every heading was measured in both faces at each
            half-step, in this hero's own 520px column and in the 350px it
            gets on a phone. 40px still overflowed one; 30px overflowed two.
            At 39/29 nothing wraps further than it did, and two headings
            come out a line shorter.

            The -0.44px tracking is unchanged and is NOT proportional — at
            39px it works out tighter than the design's ratio, which helps
            the fit rather than hurting it. It was read off Bricolage, so
            what Sora should carry is still a question for the design.
          */}
          <h1 className="font-display text-[clamp(29px,3.7vw,39px)] font-semibold leading-[1.14] tracking-[-0.44px] text-white">
            {title}
          </h1>

          {standfirst && (
            <p className="text-[clamp(17px,2vw,20px)] leading-[1.5] text-wb-on-navy-muted">
              {standfirst}
            </p>
          )}

          {status && (
            <div className="flex w-full items-start gap-3">
              <img src="/website/status-icon.svg" alt="" aria-hidden="true" width={12} height={16} className="mt-0.5 shrink-0" />
              <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
                <p className="font-mono text-[10px] font-medium tracking-[0.6px] text-wb-on-navy-muted">{status.label}</p>
                <p className="text-sm font-semibold leading-5 text-white">{status.detail}</p>
              </div>
            </div>
          )}

          {demo && <DemoButton onNavigate={onNavigate} />}
        </div>

        {(visual || visualNode) && (
          <div className="w-full shrink-0 lg:w-[640px]">
            {/*  The design frames every hero shot in a tablet bezel: #080C16
                with a translucent border and a 22px radius, the screen inset
                11px at a 12px radius. A drawn visual sits in the same frame,
                so the two kinds cannot drift apart. */}
            <div className="overflow-hidden rounded-[22px] border border-[rgba(187,195,219,0.3)] bg-[#080c16] p-[11px]">
              {visual ? (
                <img src={visual.src} alt={visual.alt} className="block w-full rounded-[12px]" />
              ) : (
                <div className="rounded-[12px]">{visualNode}</div>
              )}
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
/**
 * One line of a statement band, at one of the band's two type sizes.
 *
 * AN ORDERED LIST RATHER THAN `headingLines` + `body`, because the design does
 * not put the heading first on every page. Reading all ten product frames, the
 * band takes four different shapes:
 *
 *   heading then body   P01, P03      the assertion, then the elaboration
 *   body then heading   P02, P04, P10 the set-up, then the punchline
 *   heading only        P05, P06, P09 a two-part statement, both at full size
 *   body only           P07           two quiet lines, no large type at all
 *
 * Collapsing those into "heading(s) followed by body" would silently reorder
 * five of the nine pages that have this band and flatten P07 entirely. The
 * sizes are measured: a heading line is 34px tall in the frame, a body line
 * 29px, and every block sits 12px below the one before it, on every page.
 */
export interface StatementLine {
  text: string;
  size: 'heading' | 'body';
}

export function StatementBand({ label, lines }: { label: string; lines: StatementLine[] }) {
  return (
    <Band tone="white" className="py-20">
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
        {/*  315 + the 64px gap puts the statement's first character 379px into
            the content column, which is where the design sets it. Measured off
            the frame rather than chosen: the label column and the gap are the
            only thing establishing this page's left axis. */}
        <h2 className="w-full shrink-0 text-lg font-semibold text-wb-ink lg:w-[315px]">{label}</h2>
        {/*  gap-3 is the frame's uniform 12px between blocks, whichever size
            they are — it does not change with the mix. */}
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          {lines.map((line) =>
            line.size === 'heading' ? (
              <p key={line.text} className="text-xl font-semibold leading-snug text-wb-ink">
                {line.text}
              </p>
            ) : (
              <p key={line.text} className="max-w-[62ch] leading-relaxed text-wb-body">
                {line.text}
              </p>
            ),
          )}
        </div>
      </div>
    </Band>
  );
}

/**
 * The "what we are still building" callout — the industry pages' last band.
 *
 * A DASHED OUTLINE, NOT A FILLED CARD, and the distinction is the design
 * making a point: every other card on the site is solid because it describes
 * something that exists. This one is drawn as an outline because its contents
 * do not exist yet. Keep it dashed.
 *
 * Measured off WB-I01: full content width, 27px padding, a mono eyebrow over
 * one line of body text.
 */
export function StillBuildingBand({ label, body }: { label: string; body: string }) {
  return (
    <Band tone="white" className="py-12">
      <div className="rounded-lg border border-dashed border-wb-dash-border p-7">
        <p className="font-mono text-xs tracking-[0.6px] text-wb-ink-muted">{label}</p>
        <p className="mt-2.5 text-[15px] leading-relaxed text-wb-body">{body}</p>
      </div>
    </Band>
  );
}

/**
 * A checklist in the right-hand column — the Solutions pages' "How it works".
 *
 * NOT HowItWorksBand. That band pairs a bold term with its explanation; this
 * one has no terms at all, only points, each marked with a green tick. The
 * Solutions pages describe a sequence rather than a set of named features,
 * which is why the design drops the term column here and keeps the label one.
 *
 * Measured off WB-S01: label column 320, content from x=380 (so the same
 * left axis StatementBand establishes), a 20px tick, text at 34px from the
 * tick's left edge, and a hairline between points.
 */
export function ChecklistBand({ label, points }: { label: string; points: string[] }) {
  return (
    <Band tone="cream" className="py-16">
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
        <h2 className="w-full shrink-0 text-lg font-semibold text-wb-ink lg:w-[315px]">{label}</h2>
        <ul className="min-w-0 flex-1">
          {points.map((p, i) => (
            <li
              key={p}
              className={`flex gap-3.5 py-3.5 ${i > 0 ? 'border-t border-black/10' : 'pt-0'}`}
            >
              {/*  Decorative: every point in the list carries one, so reading
                  "tick" before each adds nothing. */}
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-wb-green text-[11px] font-bold leading-none text-white"
              >
                ✓
              </span>
              <span className="min-w-0 text-[15px] leading-relaxed text-wb-body">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}

/**
 * "The situation" beside "What changes" — the Solutions pages' opening band.
 *
 * Two cards: the situation on sand with a green eyebrow, what changes on navy
 * with a mint one. Every colour is an existing token; nothing new was needed,
 * which is a good sign the palette was read correctly the first time.
 *
 * THE PAIRING IS THE ARGUMENT. Each Solutions page opens by setting today
 * against afterwards, and the two cards are the same width and sit on one
 * row so neither reads as a footnote to the other. They stack on a phone,
 * situation first, which keeps the before/after order.
 *
 * Measured: 590 wide each in a 1200 column with a 20px gap, 36px padding.
 */
export function SituationBand({
  situation,
  changes,
}: {
  situation: { label: string; lines: string[] };
  changes: { label: string; lines: string[] };
}) {
  const card = (
    c: { label: string; lines: string[] },
    tone: 'sand' | 'navy',
  ) => (
    <div
      className={`rounded-2xl p-9 ${
        tone === 'sand' ? 'bg-wb-sand' : 'bg-wb-navy'
      }`}
    >
      <p
        className={`font-mono text-xs tracking-[0.6px] ${
          tone === 'sand' ? 'text-wb-green' : 'text-wb-mint'
        }`}
      >
        {c.label}
      </p>
      <ul className="mt-5 flex flex-col gap-3.5">
        {c.lines.map((line) => (
          <li
            key={line}
            className={`text-[18px] font-semibold leading-[1.45] ${
              tone === 'sand' ? 'text-wb-ink' : 'text-white'
            }`}
          >
            {line}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <Band tone="white" className="py-16">
      {/*  items-stretch so the shorter card still matches its neighbour's
          height, as the frame has them. */}
      <div className="grid items-stretch gap-5 md:grid-cols-2">
        {card(situation, 'sand')}
        {card(changes, 'navy')}
      </div>
    </Band>
  );
}

/**
 * "Powered by" — a label, a row of pill-shaped links, and a status line.
 *
 * NOT the same as the product pages' Related band, which sets its links as
 * plain stacked text. These really are chips: a thin outline, fully rounded,
 * laid out in a row that wraps. Confirmed against a render of both bands
 * rather than inferred from the layer names, which call them "Link chip" in
 * both places.
 */
export function PoweredByBand({
  label,
  links,
  status,
  onNavigate,
}: {
  label: string;
  links: WebsiteLink[];
  /**
   * The note under the chips. Two forms in the design: a plain sentence
   * saying what of this is built (WB-S01), or a mono `[ NOT YET ]` eyebrow
   * over the sentence (WB-S03, WB-S04). The eyebrow form is the honest-state
   * principle again and reads as a heading, so it is not folded into the
   * sentence.
   */
  status?: { label?: string; text: string };
  onNavigate?: NavigateHandler;
}) {
  return (
    <Band tone="white" className="py-12">
      <h2 className="text-[15px] font-semibold text-wb-ink">{label}</h2>
      <ul className="mt-4 flex flex-wrap gap-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <SiteLink
              href={l.href}
              onNavigate={onNavigate}
              className="inline-block rounded-full border border-wb-chip-border px-[15px] py-2.5 text-[13px] font-semibold text-wb-ink hover:border-wb-green hover:text-wb-green"
            >
              {l.label} <span aria-hidden="true">→</span>
            </SiteLink>
          </li>
        ))}
      </ul>
      {status && (
        <div className="mt-4">
          {status.label && (
            <p className="font-mono text-[11px] tracking-[0.6px] text-wb-green">{status.label}</p>
          )}
          <p className={`text-[13px] text-wb-ink-muted ${status.label ? 'mt-1.5' : ''}`}>
            {status.text}
          </p>
        </div>
      )}
    </Band>
  );
}

/**
 * Prose across the full content width, with no label column.
 *
 * The Resources pages open with a paragraph or two that belong to no band:
 * "We are writing our first pieces.", "We have not run any yet." Those lines
 * are the page being honest about having no content yet, so they are set as
 * running prose rather than dressed up as a statement with a label.
 */
export function ProseBand({ lines, tone = 'white' }: { lines: StatementLine[]; tone?: 'white' | 'cream' }) {
  return (
    <Band tone={tone} className="py-12">
      <div className="flex flex-col gap-3">
        {lines.map((l) =>
          l.size === 'heading' ? (
            <p key={l.text} className="text-xl font-semibold leading-snug text-wb-ink">
              {l.text}
            </p>
          ) : (
            <p key={l.text} className="max-w-[80ch] text-[15px] leading-relaxed text-wb-body">
              {l.text}
            </p>
          ),
        )}
      </div>
    </Band>
  );
}

/**
 * A list of forthcoming material: a title, sometimes a description.
 *
 * NOT LINKS, AND THAT IS DELIBERATE. The frames draw an arrow after each
 * item, but WB-SEO defines 58 URLs for this site and not one of them is an
 * individual post, guide, explainer, checklist or help-centre section. The
 * destinations do not exist, and the pages say so themselves ("We are writing
 * our first pieces."). An arrow on a row that goes nowhere is a worse lie
 * than a row with no arrow, so these render as plain rows until the content
 * and its URLs exist.
 */
export function ResourceListBand({
  heading,
  note,
  items,
}: {
  heading: string;
  /** The line the design sets above some of these lists. */
  note?: string;
  items: { title: string; description?: string }[];
}) {
  return (
    <Band tone="cream" className="py-16">
      <h2 className="font-display text-[clamp(24px,3vw,30px)] font-semibold leading-tight text-wb-ink">
        {heading}
      </h2>
      {note && <p className="mt-4 max-w-[80ch] text-[15px] leading-relaxed text-wb-body">{note}</p>}
      <ul className="mt-8 flex flex-col">
        {items.map((i) => (
          <li
            key={i.title}
            className="flex flex-col gap-1.5 border-t border-black/10 py-5 last:border-b md:flex-row md:items-baseline md:gap-10"
          >
            <span className="w-full shrink-0 text-[15px] font-semibold text-wb-ink md:w-[480px]">
              {i.title}
            </span>
            {i.description && (
              <span className="min-w-0 flex-1 text-[15px] leading-relaxed text-wb-body">
                {i.description}
              </span>
            )}
          </li>
        ))}
      </ul>
    </Band>
  );
}

/** What a part of the product is: the three states WB-R06 uses. */
export type BuildStatus = 'Built' | 'In build' | 'Planned';

/**
 * The product-status table — WB-R06.
 *
 * The page that makes the site's honest-state principle into a page of its
 * own: every part of the product with where it stands. Rows are 50px with the
 * badge right-aligned, as the frame sets them.
 *
 * THE BADGE COLOURS ARE ASSIGNED, NOT MEASURED. The Figma rate limit was
 * reached before this frame could be rendered and sampled, so each state
 * takes an existing measured pair from the palette: Built the affirmative
 * green tint, In build the caution pair used for release warnings, Planned a
 * neutral sand. They should be checked against the frame when the design is
 * next open.
 */
export function StatusTableBand({
  note,
  rows,
  footnotes,
}: {
  note?: string;
  rows: { name: string; status: BuildStatus }[];
  footnotes?: string[];
}) {
  const badge: Record<BuildStatus, string> = {
    Built: 'bg-wb-green-tint text-wb-green',
    'In build': 'bg-wb-warn-tint text-wb-warn-ink',
    Planned: 'bg-wb-sand text-wb-ink-muted',
  };
  return (
    <Band tone="white" className="py-12">
      {note && <p className="max-w-[80ch] text-[15px] leading-relaxed text-wb-body">{note}</p>}
      <ul className="mt-8 flex flex-col">
        {rows.map((r) => (
          <li
            key={r.name}
            className="flex items-center justify-between gap-6 border-t border-black/10 py-3.5 last:border-b"
          >
            <span className="min-w-0 text-[15px] text-wb-ink">{r.name}</span>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-semibold ${badge[r.status]}`}
            >
              {r.status}
            </span>
          </li>
        ))}
      </ul>
      {footnotes?.map((f) => (
        <p key={f} className="mt-4 text-[13px] text-wb-ink-muted">
          {f}
        </p>
      ))}
    </Band>
  );
}

/**
 * A numbered sequence — WB-C04's "How it starts".
 *
 * The pilot page is the only place the design numbers its steps, and the
 * numbers carry meaning there: they are the order a pilot actually runs in,
 * from a twenty-minute conversation to adoption. An unnumbered list would
 * read as a menu of options rather than a sequence.
 */
export function StepsBand({
  heading,
  steps,
}: {
  heading: string;
  steps: { title: string; body: string }[];
}) {
  return (
    <Band tone="cream" className="py-16">
      <h2 className="font-display text-[clamp(24px,3vw,30px)] font-semibold leading-tight text-wb-ink">
        {heading}
      </h2>
      <ol className="mt-8 flex flex-col">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-5 border-t border-black/10 py-5 last:border-b">
            {/*  The number is real content, so it is in the markup rather
                than a CSS counter — it survives being read aloud. */}
            <span className="shrink-0 font-mono text-[13px] font-medium text-wb-green">
              {i + 1}
            </span>
            <div className="min-w-0 flex flex-col gap-1.5 md:flex-row md:items-baseline md:gap-10">
              <span className="w-full shrink-0 text-[15px] font-semibold text-wb-ink md:w-[320px]">
                {s.title}
              </span>
              <span className="min-w-0 flex-1 text-[15px] leading-relaxed text-wb-body">
                {s.body}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </Band>
  );
}

/**
 * A short note: a small label with its text beneath, across the full width.
 *
 * DISTINCT FROM StatementBand, which sets its label in a 320px column with
 * the prose beside it at 34px. This one stacks a 28px label over 26px text
 * running the full 1200 — a quieter, smaller block. The design uses it for
 * exactly the places a page qualifies itself: "What we do not claim" on
 * Security and Tenant Isolation, and "Not yet" on Lot Genealogy.
 *
 * That it is smaller than the claims above it is the design's judgement and
 * not ours to correct; it is still full width and in the reading flow, not
 * tucked into a margin.
 */
export function NoteBand({ label, body }: { label: string; body: string }) {
  return (
    <Band tone="white" className="py-12">
      <h2 className="text-[15px] font-semibold text-wb-ink">{label}</h2>
      <p className="mt-2 max-w-[90ch] text-[15px] leading-relaxed text-wb-body">{body}</p>
    </Band>
  );
}

/**
 * "Used by" — a label over a list of links, full width.
 *
 * The Platform pages' equivalent of the product pages' Related band, and
 * deliberately not the same component: this is one column of links with no
 * "What you configure" or "Not yet" beside it.
 */
export function UsedByBand({
  label,
  links,
  onNavigate,
}: {
  label: string;
  links: WebsiteLink[];
  onNavigate?: NavigateHandler;
}) {
  return (
    <Band tone="white" className="py-12">
      <h2 className="text-[15px] font-semibold text-wb-ink">{label}</h2>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map((l) => (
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
    </Band>
  );
}

/**
 * A band of full-width assertions — WB-P00 and WB-L00.
 *
 * NOT StatementBand. That band has a label in a 315px column with the prose
 * set beside it; these lines start at the content edge and run the full 1200,
 * with no label at all. Same type size, different band, and the difference is
 * what makes them read as a list of claims rather than an explained point.
 *
 * Measured: each line 34px tall, 46px apart, so 12px between them.
 */
export function AssertionsBand({ lines }: { lines: string[] }) {
  return (
    <Band tone="white" className="py-20">
      <ul className="flex flex-col gap-3">
        {lines.map((line) => (
          <li key={line} className="text-xl font-semibold leading-snug text-wb-ink">
            {line}
          </li>
        ))}
      </ul>
    </Band>
  );
}

/**
 * A labelled list inside a How-it-works row.
 *
 * WB-P05 is the only product frame that needs this, and it needs it badly: the
 * "Conditions evaluated at the point of decision" row carries two named lists,
 * "Blocks by default" (seven conditions) and "Warnings by default" (three).
 * Flattening those into prose would lose the one thing the band is for — that
 * a customer can see which conditions stop a release and which merely warn,
 * and that the two sets are different lengths.
 *
 * THEY ARE NOT PART OF THE ROW'S TEXT COLUMN. The design breaks them out as a
 * pair of tinted cards across the full content width, below the row they
 * belong to. An earlier version of this file rendered them as indented lists
 * inside the description column; that read as an afterthought, which is the
 * opposite of the emphasis the design gives them.
 *
 * Measured off the frame: cards 590 wide with a 20px gap in a 1200 column,
 * 24px padding, 12px radius, rows 34px apart, an 18px marker.
 */
export interface HowItWorksList {
  label: string;
  /**
   * 'stop' is the red card whose markers are filled ✕ badges; 'warn' is the
   * amber card whose markers are hollow rings. The design uses no other pair.
   */
  tone?: 'stop' | 'warn';
  items: string[];
}

function ConditionCards({ lists }: { lists: HowItWorksList[] }) {
  return (
    //  40px above, matching the frame's gap between the row's rule and the
    //  cards. The cards sit between that rule and the next row's border-t.
    <div className="grid gap-5 pb-10 pt-10 md:grid-cols-2">
      {lists.map((list) => {
        const stop = list.tone === 'stop';
        return (
          <div
            key={list.label}
            className={`rounded-xl p-6 ${stop ? 'bg-wb-block-tint' : 'bg-wb-warn-tint'}`}
          >
            <h3
              className={`text-[17px] font-semibold leading-snug ${
                stop ? 'text-wb-block-ink' : 'text-wb-warn-ink'
              }`}
            >
              {list.label}
            </h3>
            <ul className="mt-3 flex flex-col gap-3">
              {list.items.map((item) => (
                <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-wb-ink">
                  {/*  The marker is decorative: the card's own heading already
                      says whether these block or warn, so announcing "times"
                      before each of seven items would only add noise. */}
                  {stop ? (
                    <span
                      aria-hidden="true"
                      className="mt-px flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] bg-wb-block-ink text-[10px] font-bold leading-none text-white"
                    >
                      ✕
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="mt-px h-[18px] w-[18px] shrink-0 rounded-full border-2 border-wb-warn-ink"
                    />
                  )}
                  <span className="min-w-0">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export interface HowItWorksRow {
  title: string;
  paras: string[];
  lists?: HowItWorksList[];
  /**
   * Makes the term a link.
   *
   * Only the Legal and Privacy page uses it, and only since the design
   * added a Privacy Policy page for it to point at. Terms of Use and
   * Cookie Settings sit in the same list without one, because the first
   * has no page and the second has nothing to open — a row that looks
   * like a link and goes nowhere is worse than a row that does not.
   */
  href?: string;
}

/**
 * The cream band carrying the mechanism, as a definition list.
 *
 * `<dl>` rather than a grid of divs: every row is a term and its description,
 * which is what a definition list is for, and it survives being read aloud in
 * a way that two unrelated columns do not.
 */
export function HowItWorksBand({
  heading,
  rows,
  tone = 'cream',
  onNavigate,
}: {
  /** Optional: the glossary is the same definition list with no heading. */
  heading?: string;
  rows: HowItWorksRow[];
  tone?: 'cream' | 'white';
  /** Only needed where a row carries an `href`. */
  onNavigate?: NavigateHandler;
}) {
  return (
    <Band tone={tone} className="py-20">
      {heading && (
        <h2 className="font-display text-[clamp(28px,3.4vw,36px)] font-semibold leading-tight text-wb-ink">
          {heading}
        </h2>
      )}
      <dl className={heading ? 'mt-10' : ''}>
        {rows.map((r) => (
          //  A fragment, not a wrapper: the cards are a sibling of the row at
          //  full content width, so nesting them in the row's flex container
          //  would trap them in the description column.
          <Fragment key={r.title}>
            <div
              className={`flex flex-col gap-3 border-t border-black/10 py-6 lg:flex-row lg:gap-16 ${
                r.lists ? 'border-b' : 'last:border-b'
              }`}
            >
              <dt className="w-full shrink-0 text-[15px] font-semibold text-wb-ink lg:w-[367px]">
                {r.href ? (
                  <SiteLink href={r.href} onNavigate={onNavigate} className="hover:underline">
                    {r.title}
                  </SiteLink>
                ) : (
                  r.title
                )}
              </dt>
              <dd className="m-0 min-w-0 flex-1 space-y-3">
                {r.paras.map((p) => (
                  <p key={p} className="max-w-[70ch] text-[15px] leading-relaxed text-wb-body">
                    {p}
                  </p>
                ))}
              </dd>
            </div>
            {r.lists && <ConditionCards lists={r.lists} />}
          </Fragment>
        ))}
      </dl>
    </Band>
  );
}

export interface RelatedContent {
  connectsTo: WebsiteLink[];
  /** What the customer sets up themselves. Present on all ten product pages. */
  configure: string;
  /**
   * What this release deliberately does NOT do.
   *
   * OPTIONAL, AND THAT IS THE DESIGN'S CHOICE, NOT A SHORTCUT. Five of the ten
   * product frames carry this column (P01, P03, P04, P08, P09) and five do not
   * (P02, P05, P06, P07, P10). An earlier version of this file asserted every
   * page had one; that was generalised from P01 before the other nine frames
   * were read. Where a page does carry one, it keeps the same type size as the
   * other two columns — see the band below.
   */
  notYet?: string;
}

/**
 * "Connects to / What you configure / Not yet".
 *
 * THE THIRD COLUMN IS THE POINT, WHERE A PAGE HAS ONE. A marketing page that
 * names what the product does not do, in the same type size as what it does,
 * is unusual and is the company's stated principle in practice. Half the
 * product frames carry it (see RelatedContent.notYet). On those pages do not
 * drop it, shrink it, or move it below the fold because the page feels
 * negative — it is set at the same 13px as the other two columns deliberately.
 *
 * The grid stays three columns when the third is absent, so "Connects to" and
 * "What you configure" keep the x positions measured off the design instead of
 * widening to fill the row.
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
        {content.notYet && (
          <div className="min-w-0">
            <h2 className="text-[15px] font-semibold text-wb-ink">Not yet</h2>
            <p className="mt-4 text-[13px] leading-relaxed text-wb-body">{content.notYet}</p>
          </div>
        )}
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
