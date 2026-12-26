/**
 * The home page — Figma "Website — UI", WB-H01 (node 574:604).
 *
 * Eleven bands, every one of them bespoke. This is the one page in the site
 * that is not a template, which is why its copy sits here with its markup
 * rather than in content/ like the product pages: there is exactly one Home,
 * and each section's words and its layout were designed together. Splitting
 * them would mean maintaining a data shape used once.
 *
 * MEASURED, not guessed: the problem band's paired cards are #E6F0E6 and
 * #F4F1EB, its closing statement card is the navy, and the chain's step cards
 * are #1B284A — all sampled off the rendered frames, which is also where the
 * detail below came from that no amount of reading the copy would have given.
 *
 * THE CHAIN'S NUMBERS ARE COLOUR-CODED, and it is not decoration. Steps 01–04
 * and 07–08 are green, 05 is amber and 06 is red, because 05 is the reading
 * that falls out of specification and 06 is the deviation that blocks release.
 * The story turns at those two steps and the design says so in colour. Keep
 * it: a uniformly green chain quietly removes the only tension in the
 * sequence.
 *
 * "WHERE WE ARE" IS LOAD-BEARING COPY. A marketing home page with a section
 * headed "Honest about where we are", listing what is in build and naming the
 * month it enters pilot, is the company's stated principle applied to its own
 * front door. It is the first thing that would be cut to make the page
 * shorter. Don't.
 */

import SiteLink, { type NavigateHandler } from '../SiteLink';
import { Band, ClosingBand, DemoButton } from '../sections';
import { NAV_GROUPS, ROUTES } from '../nav';

const HERO = '/website/home-hero.svg';

/** Mono eyebrow, e.g. "[ THE PROBLEM ]". */
function Eyebrow({ children, onDark = false }: { children: string; onDark?: boolean }) {
  return (
    <p className={`font-mono text-xs font-medium tracking-[0.72px] ${onDark ? 'text-wb-mint' : 'text-wb-green'}`}>
      {children}
    </p>
  );
}

/**
 * 36/25 rather than 38/26, for the same reason the H1s came down: Sora is
 * the wider face. Of the 126 heading-and-width combinations below H1 on
 * this site, these were the only two that wrapped further than they were
 * drawn — "Your operation is connected. Your compliance is scattered."
 * went to two lines at 38px in this 1080px column, and "Honest about
 * where we are." went to two at 26px on a phone. 37px and 26px still
 * broke; 36 and 25 do not.
 */
function SectionHeading({ children, onDark = false }: { children: string; onDark?: boolean }) {
  return (
    <h2
      className={`mt-5 max-w-[1080px] font-display text-[clamp(25px,3.2vw,36px)] font-semibold leading-[1.12] tracking-[-0.3px] ${
        onDark ? 'text-white' : 'text-wb-ink'
      }`}
    >
      {children}
    </h2>
  );
}

const TICKS = [
  'Batches are checked.',
  'Deviations are investigated.',
  'CAPAs are raised.',
  'SOPs are followed.',
  'Licences are renewed.',
];

const SCATTERED = [
  'A spreadsheet for renewals.',
  'A shared drive for SOPs.',
  'An inbox for approvals.',
  'A WhatsApp thread for follow-ups.',
  'Someone’s memory for what happened last time.',
];

/** tone drives the number's colour: the story turns at 05 and 06. */
const CHAIN: { n: string; text: string; tone: 'ok' | 'warn' | 'stop' }[] = [
  { n: '01', text: 'A material lot arrives and is held in quarantine.', tone: 'ok' },
  { n: '02', text: 'It is tested and released.', tone: 'ok' },
  { n: '03', text: 'It is dispensed into a batch, and the link is recorded.', tone: 'ok' },
  { n: '04', text: 'The batch moves through its stages, with checks at each one.', tone: 'ok' },
  { n: '05', text: 'A reading falls out of specification. It is flagged.', tone: 'warn' },
  { n: '06', text: 'A deviation is raised. Release is blocked.', tone: 'stop' },
  { n: '07', text: 'The deviation is resolved. The batch is released.', tone: 'ok' },
  { n: '08', text: 'A certificate is generated in one action.', tone: 'ok' },
];

const PRODUCT_GROUPS: { label: string; slugs: string[] }[] = [
  { label: '[ RUN THE PROCESS ]', slugs: ['batch-records', 'master-formula', 'materials-and-lots'] },
  { label: '[ CONTROL QUALITY EVENTS ]', slugs: ['deviations-and-capa', 'batch-release', 'certificate-of-analysis'] },
  { label: '[ STAY COMPLIANT ]', slugs: ['documents-and-training', 'regulatory-submissions', 'licences-and-registrations'] },
  { label: '[ WATCH THE FACILITY ]', slugs: ['facility-monitoring'] },
];

const PLATFORM_POINTS = [
  ['Every gate is enforced on the server, not the screen.', 'A blocked release stays blocked, whatever button is pressed.'],
  ['Every signature is bound to what was signed.', 'Re-authentication. A declared meaning. A record of exactly what the signer saw.'],
  ['Every action is in the audit trail.', 'In sequence, and in a form that would reveal any alteration.'],
  ['Every process is yours.', 'Your stages. Your approval chains. Your release conditions.'],
];

const WRONG = ['Wrong document checklists.', 'Wrong submission stages.', 'Wrong renewal timelines.'];

const DIFFERENT = [
  ['A NAPAMS compliance directive pauses the application.', 'It does not send you back to Preparation. Review resumes from the stage where the query was raised, because that is what actually happens.'],
  ['Renewal preparation begins twelve months out.', 'Not ninety days. By ninety days you are already late.'],
  ['SON runs on its own rhythm.', 'MANCAP validity, quarterly inspections and NIS standards are handled separately from NAFDAC, because they are separate.'],
  ['CTD dossiers are structured as the Agency expects them.', 'Completeness is checked before submission, because an incomplete dossier is rejected outright.'],
];

const SOLUTIONS = [
  ['Inspection readiness.', 'Be ready before the inspector arrives.', '/solutions/inspection-readiness'],
  ['Batch release control.', 'No release unless the chain is intact.', '/solutions/batch-release-control'],
  ['Traceability.', 'From supplier lot to certificate, in minutes.', '/solutions/end-to-end-traceability'],
  ['Deviation to CAPA.', 'Nothing closes because someone clicked a button.', '/solutions/deviation-to-capa'],
  ['Licence tracking.', 'No expiry surprises.', '/solutions/licence-and-registration-tracking'],
  ['Training compliance.', 'Only trained people sign.', '/solutions/training-compliance'],
];

const INSPECTOR = [
  ['“Show me the batch record.”', 'You can.'],
  ['“Who released this?”', 'You know.'],
  ['“What happened after the deviation?”', 'The chain is there.'],
];

export default function HomePage({ onNavigate }: { onNavigate?: NavigateHandler }) {
  const products = NAV_GROUPS.find((g) => g.id === 'products')!;
  const bySlug = (slug: string) => products.items.find((i) => i.href.endsWith('/' + slug))!;

  return (
    <main>
      {/* ── hero ─────────────────────────────────────────────────────────── */}
      <Band tone="navy" className="pt-16">
        <div className="max-w-[46rem]">
          {/*
            THE MINIMUM COMES DOWN, THE MAXIMUM DOES NOT. This hero has a
            736px column of its own — wider than the templates' 520 — and
            measured in it, Sora still sets this headline in two lines at
            56px, so the desktop size is the design's and stays. On a phone
            the column is 350px and 34px wrapped it to four lines where
            Bricolage took three; 33px puts it back to three.
          */}
          <h1 className="font-display text-[clamp(33px,5vw,56px)] font-semibold leading-[1.06] tracking-[-0.5px] text-white">
            The operating system for regulated manufacturing.
          </h1>
          <p className="mt-5 text-[clamp(18px,2.2vw,22px)] font-semibold leading-snug text-wb-mint">
            Run quality. Control compliance. Stay ready to prove it.
          </p>
          <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-wb-on-navy-muted">
            Criateur connects production, quality and regulatory work in one system. From the day a material arrives to
            the day a certificate is issued.
          </p>
          <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-wb-on-navy-muted">
            Built around the way regulated manufacturing actually runs in Nigeria.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <DemoButton onNavigate={onNavigate} />
            <SiteLink
              href="/products"
              onNavigate={onNavigate}
              className="rounded-lg border border-white/25 px-[22px] py-3.5 text-[15px] font-semibold text-white hover:bg-white/10"
            >
              Explore the Products <span aria-hidden="true">→</span>
            </SiteLink>
          </div>
          <p className="mt-6 font-mono text-xs leading-relaxed text-wb-on-navy-muted">
            For pharmaceutical, herbal and nutraceutical, food and beverage, and cosmetics manufacturers.
          </p>
        </div>
        <div className="mt-14">
          <img
            src={HERO}
            alt="The Criateur compliance overview: batches in progress, open deviations, licences expiring and inspection readiness, with a signed approval and a passed line clearance."
            className="block w-full rounded-t-[18px]"
          />
        </div>
      </Band>

      {/* ── the problem ──────────────────────────────────────────────────── */}
      <Band tone="white" className="py-24">
        <Eyebrow>[ THE PROBLEM ]</Eyebrow>
        <SectionHeading>Your operation is connected. Your compliance is scattered.</SectionHeading>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-wb-green-tint p-7">
            <h3 className="text-[17px] font-semibold text-wb-ink">Your teams already do the work.</h3>
            <ul className="mt-5 flex flex-col gap-4">
              {TICKS.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <svg width="17" height="17" viewBox="0 0 17 17" className="mt-0.5 shrink-0" aria-hidden="true">
                    <circle cx="8.5" cy="8.5" r="8.5" fill="#117A47" />
                    <path d="M4.6 8.7l2.6 2.5 5-5.2" stroke="#fff" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-[15px] text-wb-ink">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-wb-sand p-7">
            <h3 className="text-[17px] font-semibold text-wb-ink">But the evidence lives somewhere else.</h3>
            <ul className="mt-5 flex flex-col gap-2.5">
              {SCATTERED.map((t) => (
                /*  The dashed lower edge is the design's: each one reads as a
                    torn-off scrap rather than a tidy row, which is the point
                    being made about where the evidence actually is. */
                <li
                  key={t}
                  className="rounded-md border-b-2 border-dashed border-black/15 bg-white px-3.5 py-2.5 text-[14px] text-wb-ink"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 text-[clamp(19px,2.4vw,24px)] font-semibold text-wb-ink">
          Then NAFDAC schedules an inspection.
        </p>
        <p className="mt-2 text-[clamp(19px,2.4vw,24px)] font-semibold" style={{ color: '#C62F1E' }}>
          And everyone starts looking for the same records.
        </p>

        <div className="mt-10 rounded-2xl bg-wb-navy p-9">
          <p className="max-w-[40ch] text-[clamp(19px,2.4vw,25px)] font-semibold leading-snug text-white">
            Criateur puts the work and the evidence in the same system.
          </p>
          <p className="mt-3 text-[15px] text-wb-on-navy-muted">
            So compliance is not something you reconstruct the week before.
          </p>
          <p className="mt-1.5 text-[15px] font-semibold text-wb-mint">It is a by-product of how the operation runs.</p>
        </div>
      </Band>

      {/* ── the chain ────────────────────────────────────────────────────── */}
      <Band tone="navy" className="py-24">
        <Eyebrow onDark>[ THE CHAIN ]</Eyebrow>
        <SectionHeading onDark>One chain. From material to certificate.</SectionHeading>

        <div className="mt-7 flex flex-col gap-1 text-[15.5px] text-wb-on-navy-muted">
          <p>Any quality system can hold documents.</p>
          <p>Any production system can run a line.</p>
          <p>Neither knows what the other knows.</p>
          <p>Criateur connects them.</p>
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CHAIN.map((s) => {
            const tone =
              s.tone === 'warn'
                ? { num: 'text-wb-amber', ring: 'border-wb-amber-ring' }
                : s.tone === 'stop'
                  ? { num: 'text-wb-stop', ring: 'border-wb-stop-ring' }
                  : { num: 'text-wb-mint', ring: 'border-white/10' };
            return (
              <li key={s.n} className={`rounded-xl border bg-wb-navy-raised p-5 ${tone.ring}`}>
                <p className={`font-mono text-xs font-medium ${tone.num}`}>{s.n}</p>
                <p className="mt-2.5 text-[14.5px] font-semibold leading-snug text-white">{s.text}</p>
              </li>
            );
          })}
        </ol>

        <h3 className="mt-12 font-display text-[clamp(24px,3vw,32px)] font-semibold text-white">Ten minutes. One story.</h3>
        <p className="mt-3 text-[15.5px] text-wb-on-navy-muted">
          Every step answers a question a Head of Quality actually has.
        </p>
        <div className="mt-7">
          <DemoButton onNavigate={onNavigate} />
        </div>
      </Band>

      {/* ── products ─────────────────────────────────────────────────────── */}
      <Band tone="white" className="py-24">
        <Eyebrow>[ PRODUCTS ]</Eyebrow>
        <SectionHeading>Ten products. One record.</SectionHeading>

        <div className="mt-11 flex flex-col gap-10">
          {PRODUCT_GROUPS.map((g) => (
            <div key={g.label}>
              <p className="font-mono text-[11px] font-medium tracking-[0.72px] text-wb-ink-muted">{g.label}</p>
              <ul className="mt-4 grid gap-x-8 gap-y-5 md:grid-cols-3">
                {g.slugs.map((slug) => {
                  const it = bySlug(slug);
                  return (
                    <li key={slug} className="min-w-0">
                      <SiteLink href={it.href} onNavigate={onNavigate} className="group block">
                        <span className="block text-[15.5px] font-semibold text-wb-ink group-hover:text-wb-green">
                          {it.label} <span aria-hidden="true">→</span>
                        </span>
                        <span className="mt-1 block text-[13.5px] leading-snug text-wb-body">{it.blurb}</span>
                      </SiteLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-11 max-w-[76ch] text-[15.5px] leading-relaxed text-wb-body">
          Each one works alone. All of them share the same records, so a deviation raised on the floor is visible at
          release, and a licence that lapses is visible at dispensing.
        </p>
        <SiteLink href="/products" onNavigate={onNavigate} className="mt-5 inline-block text-[15px] font-semibold text-wb-green hover:underline">
          Explore the Products <span aria-hidden="true">→</span>
        </SiteLink>
      </Band>

      {/* ── platform ─────────────────────────────────────────────────────── */}
      <Band tone="cream" className="py-24">
        <Eyebrow>[ PLATFORM ]</Eyebrow>
        <SectionHeading>The engine underneath is the point.</SectionHeading>
        <p className="mt-5 max-w-[60ch] text-[15.5px] leading-relaxed text-wb-body">
          Anyone can build a form. The difficulty is making the rules hold.
        </p>

        <dl className="mt-10 grid gap-x-10 gap-y-7 md:grid-cols-2">
          {PLATFORM_POINTS.map(([t, d]) => (
            <div key={t} className="min-w-0">
              <dt className="text-[15.5px] font-semibold text-wb-ink">{t}</dt>
              <dd className="m-0 mt-1.5 text-[14.5px] leading-relaxed text-wb-body">{d}</dd>
            </div>
          ))}
        </dl>

        <SiteLink href="/platform" onNavigate={onNavigate} className="mt-9 inline-block text-[15px] font-semibold text-wb-green hover:underline">
          Explore the Platform <span aria-hidden="true">→</span>
        </SiteLink>
      </Band>

      {/* ── different by design ──────────────────────────────────────────── */}
      <Band tone="white" className="py-24">
        <Eyebrow>[ DIFFERENT BY DESIGN ]</Eyebrow>
        <SectionHeading>Built for NAFDAC. Not adapted for it.</SectionHeading>

        <p className="mt-5 max-w-[66ch] text-[15.5px] leading-relaxed text-wb-body">
          Most compliance platforms were designed around FDA or EMA and configured for everywhere else afterwards. The
          gap shows immediately.
        </p>

        <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
          {WRONG.map((w) => (
            <li key={w} className="flex items-center gap-2.5 text-[15px] text-wb-ink">
              <svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true" className="shrink-0">
                <path d="M3 3l9 9M12 3l-9 9" stroke="#C62F1E" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {w}
            </li>
          ))}
        </ul>

        <h3 className="mt-12 font-display text-[clamp(21px,2.6vw,27px)] font-semibold text-wb-ink">Criateur starts here.</h3>
        <dl className="mt-7 flex flex-col">
          {DIFFERENT.map(([t, d]) => (
            <div key={t} className="border-t border-black/10 py-6 last:border-b">
              <dt className="text-[15.5px] font-semibold text-wb-ink">{t}</dt>
              <dd className="m-0 mt-2 max-w-[78ch] text-[14.5px] leading-relaxed text-wb-body">{d}</dd>
            </div>
          ))}
        </dl>
      </Band>

      {/* ── solutions ────────────────────────────────────────────────────── */}
      <Band tone="cream" className="py-24">
        <Eyebrow>[ SOLUTIONS ]</Eyebrow>
        <SectionHeading>Start from the problem, not the module.</SectionHeading>

        <ul className="mt-10 grid gap-x-8 gap-y-6 md:grid-cols-3">
          {SOLUTIONS.map(([t, d, href]) => (
            <li key={href} className="min-w-0">
              <SiteLink href={href} onNavigate={onNavigate} className="group block">
                <span className="block text-[15.5px] font-semibold text-wb-ink group-hover:text-wb-green">
                  {t} <span aria-hidden="true">→</span>
                </span>
                <span className="mt-1 block text-[13.5px] leading-snug text-wb-body">{d}</span>
              </SiteLink>
            </li>
          ))}
        </ul>

        <SiteLink href="/solutions" onNavigate={onNavigate} className="mt-9 inline-block text-[15px] font-semibold text-wb-green hover:underline">
          See all Solutions <span aria-hidden="true">→</span>
        </SiteLink>
      </Band>

      {/* ── industries ───────────────────────────────────────────────────── */}
      <Band tone="white" className="py-24">
        <Eyebrow>[ INDUSTRIES ]</Eyebrow>
        <SectionHeading>For operations that answer to a regulator.</SectionHeading>

        <ul className="mt-9 flex flex-wrap gap-3">
          {NAV_GROUPS.find((g) => g.id === 'industries')!.items.map((i) => (
            <li key={i.href}>
              <SiteLink
                href={i.href}
                onNavigate={onNavigate}
                className="inline-block rounded-full border border-black/15 px-5 py-2.5 text-[14.5px] text-wb-ink hover:border-wb-green hover:text-wb-green"
              >
                {i.label}.
              </SiteLink>
            </li>
          ))}
        </ul>

        <SiteLink href="/industries" onNavigate={onNavigate} className="mt-9 inline-block text-[15px] font-semibold text-wb-green hover:underline">
          Find your industry <span aria-hidden="true">→</span>
        </SiteLink>
      </Band>

      {/* ── the difference ───────────────────────────────────────────────── */}
      <Band tone="navy" className="py-24">
        <Eyebrow onDark>[ THE DIFFERENCE ]</Eyebrow>
        <SectionHeading onDark>Stop preparing for compliance. Start operating with it.</SectionHeading>

        <p className="mt-8 text-[15.5px] text-wb-on-navy-muted">When an inspector says:</p>
        <dl className="mt-5 flex flex-col gap-5">
          {INSPECTOR.map(([q, a]) => (
            <div key={q} className="flex flex-col gap-1 border-l-2 border-wb-mint/40 pl-5 sm:flex-row sm:items-baseline sm:gap-6">
              <dt className="text-[clamp(17px,2vw,20px)] font-semibold text-white">{q}</dt>
              <dd className="m-0 text-[15.5px] font-semibold text-wb-mint">{a}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-10 max-w-[70ch] text-[15.5px] leading-relaxed text-wb-on-navy-muted">
          And when your MD asks where you are exposed, you do not start with a spreadsheet.
        </p>
      </Band>

      {/* ── where we are ─────────────────────────────────────────────────── */}
      <Band tone="white" className="py-24">
        <Eyebrow>[ WHERE WE ARE ]</Eyebrow>
        <SectionHeading>Honest about where we are.</SectionHeading>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-wb-green-tint p-7">
            <p className="font-mono text-[11px] font-medium tracking-[0.72px] text-wb-green">BUILT</p>
            <p className="mt-3 text-[15px] leading-relaxed text-wb-ink">
              The audit trail, document control, CAPA, inspection readiness, risk register, roles, the lifecycle engine,
              electronic signatures, record locking, regulatory submissions, the product registry, the licence vault and
              SON compliance.
            </p>
          </div>
          <div className="rounded-2xl bg-wb-sand p-7">
            <p className="font-mono text-[11px] font-medium tracking-[0.72px]" style={{ color: '#A35A20' }}>
              IN BUILD
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-wb-ink">
              The manufacturing layer. Materials, formula, batch records, release and the Certificate of Analysis. It
              enters pilot use in November.
            </p>
          </div>
        </div>

        <p className="mt-8 text-[15.5px] font-semibold text-wb-ink">
          We would rather you hear it from us than find it in a demo.
        </p>
        <SiteLink
          href="/company/our-approach"
          onNavigate={onNavigate}
          className="mt-4 inline-block text-[15px] font-semibold text-wb-green hover:underline"
        >
          Read how we work <span aria-hidden="true">→</span>
        </SiteLink>
      </Band>

      <ClosingBand onNavigate={onNavigate} />
    </main>
  );
}
