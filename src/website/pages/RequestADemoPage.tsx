/**
 * /request-a-demo — WB-D01, WB-D01b and WB-D01c.
 *
 * Three frames, one page: D01 is the form, D01b is the same form with the
 * Industry list open, and D01c is the same page with the form replaced by a
 * confirmation. So the industry list is a `<select>` and the confirmation is
 * a state, not two more pages.
 *
 * THE CONFIRMATION IS NOT SHOWN UNLESS SOMETHING WAS ACTUALLY SENT. The page
 * takes an optional `onSubmit`. With a handler, a successful call switches to
 * D01c's "Thank you. We have your request." Without one — which is the case
 * in this build, since the site is not wired to anything — submitting says so
 * plainly instead. Showing a thank-you for a request that went nowhere would
 * be the one kind of dishonesty this entire site is written against.
 *
 * Copy transcribed from the frames, including the bracketed "[ one working
 * day ]", which is the designer's placeholder for a commitment the company
 * has not made yet.
 */

import { useState, type FormEvent } from 'react';
import SiteLink, { type NavigateHandler } from '../SiteLink';
import { Band, PageHero } from '../sections';

export interface DemoRequest {
  fullName: string;
  workEmail: string;
  company: string;
  role: string;
  industry: string;
  interest: string;
}

/** The chain the session walks, from WB-D01. The same story the home page tells. */
const CHAIN: string[] = [
  'A material lot arrives and is held.',
  'It is tested and released.',
  'It is dispensed into a batch.',
  'The batch moves through its stages.',
  'A reading falls out of specification.',
  'A deviation is raised, and release is blocked.',
  'The deviation is resolved. The batch is released.',
  'A certificate is generated.',
];

/** WB-D01b's open Industry list. */
const INDUSTRIES = [
  'Pharmaceuticals',
  'Herbal and nutraceuticals',
  'Food and beverage',
  'Cosmetics and personal care',
  'Contract manufacturer',
  'Other',
];

const FIELD =
  'mt-1.5 w-full rounded-lg border border-wb-chip-border bg-white px-3.5 py-2.5 text-[15px] text-wb-ink outline-none focus:border-wb-green';

export default function RequestADemoPage({
  onNavigate,
  onSubmit,
}: {
  onNavigate?: NavigateHandler;
  /** Supplied by whatever hosts this site. Absent in the standalone build. */
  onSubmit?: (request: DemoRequest) => Promise<void>;
}) {
  const [state, setState] = useState<'form' | 'sending' | 'sent' | 'not-wired'>('form');
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const request: DemoRequest = {
      fullName: String(data.get('fullName') ?? ''),
      workEmail: String(data.get('workEmail') ?? ''),
      company: String(data.get('company') ?? ''),
      role: String(data.get('role') ?? ''),
      industry: String(data.get('industry') ?? ''),
      interest: String(data.get('interest') ?? ''),
    };
    if (!onSubmit) {
      setState('not-wired');
      return;
    }
    setState('sending');
    setError(null);
    try {
      await onSubmit(request);
      setState('sent');
    } catch (err) {
      setState('form');
      setError(err instanceof Error ? err.message : 'That did not send. Please try again.');
    }
  }

  return (
    <main>
      <PageHero
        content={{
          breadcrumb: [],
          title: 'See the chain, not a tour.',
          standfirst: 'A twenty-minute session with someone who understands your operation.',
          demo: false,
        }}
        onNavigate={onNavigate}
      />

      <Band tone="white" className="py-16">
        <p className="text-[17px] font-semibold text-wb-ink">
          We walk one story from start to finish, on seeded pharmaceutical data:
        </p>
        <ol className="mt-6 flex flex-col gap-3">
          {CHAIN.map((step, i) => (
            <li key={step} className="flex gap-4 text-[15px] leading-relaxed text-wb-body">
              <span className="shrink-0 font-mono text-[13px] text-wb-green">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[15px] leading-relaxed text-wb-body">
          Then we look at the parts of your own process that matter most to you.
        </p>
      </Band>

      <Band tone="cream" className="py-12">
        <h2 className="text-[15px] font-semibold text-wb-ink">Honest about the data.</h2>
        <p className="mt-2 max-w-[80ch] text-[15px] leading-relaxed text-wb-body">
          The demonstration runs on seeded data, not a live customer. You will see the system
          working. You will not see a customer’s records.
        </p>
      </Band>

      <Band tone="white" className="py-16">
        {state === 'sent' ? (
          //  WB-D01c. Only reachable after a handler has actually resolved.
          <div className="max-w-[70ch]">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-wb-green text-sm font-bold text-white"
            >
              ✓
            </span>
            <h2 className="mt-5 font-display text-[clamp(24px,3vw,30px)] font-semibold text-wb-ink">
              Thank you. We have your request.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-wb-body">
              We will reply within [ one working day ] to arrange a time.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-wb-body">
              If there is something specific you would like us to prepare, reply to the
              confirmation email. It comes straight to us.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="max-w-[640px]" noValidate={false}>
            <h2 className="font-display text-[clamp(24px,3vw,30px)] font-semibold text-wb-ink">
              Request a Demo
            </h2>
            <div className="mt-6 flex flex-col gap-5">
              {[
                { name: 'fullName', label: 'Full name', required: true },
                { name: 'workEmail', label: 'Work email', required: true, type: 'email' },
                { name: 'company', label: 'Company', required: true },
                { name: 'role', label: 'Your role', required: true },
              ].map((f) => (
                <label key={f.name} className="block">
                  <span className="text-[13px] font-semibold text-wb-ink">
                    {f.label} {f.required && <span aria-hidden="true">*</span>}
                  </span>
                  <input
                    name={f.name}
                    type={f.type ?? 'text'}
                    required={f.required}
                    className={FIELD}
                  />
                </label>
              ))}

              <label className="block">
                <span className="text-[13px] font-semibold text-wb-ink">
                  Industry <span aria-hidden="true">*</span>
                </span>
                <select name="industry" required defaultValue="" className={FIELD}>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {INDUSTRIES.map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-[13px] font-semibold text-wb-ink">
                  What would you most like to see? (optional)
                </span>
                <textarea name="interest" rows={3} className={FIELD} />
              </label>
            </div>

            {error && (
              <p role="alert" className="mt-4 text-[13px] text-wb-stop">
                {error}
              </p>
            )}

            {state === 'not-wired' && (
              //  Says what actually happened. See this file's header.
              <p role="status" className="mt-4 max-w-[70ch] text-[13px] text-wb-ink-muted">
                This form is not connected to anything yet, so nothing was sent. The page is
                built; the handler that delivers a request is not.
              </p>
            )}

            <button
              type="submit"
              disabled={state === 'sending'}
              className="mt-6 inline-block rounded-lg bg-wb-green px-5 py-3 text-[15px] font-semibold text-white hover:bg-wb-green-hover disabled:opacity-60"
            >
              {state === 'sending' ? 'Sending…' : 'Request a Demo'}
            </button>

            <p className="mt-4 text-[13px] text-wb-ink-muted">
              We use these details to arrange your session and for nothing else. See our{' '}
              <SiteLink
                href="/company/legal-and-privacy"
                onNavigate={onNavigate}
                className="font-semibold text-wb-ink hover:text-wb-green"
              >
                Privacy Policy
              </SiteLink>
              .
            </p>
          </form>
        )}
      </Band>

      <Band tone="navy" className="py-14">
        <h2 className="font-display text-[clamp(22px,2.6vw,28px)] font-semibold text-white">
          Want to work with us beyond the demo?
        </h2>
        <p className="mt-3 max-w-[70ch] text-[15px] leading-relaxed text-wb-on-navy-muted">
          If the session is useful, the next step is a pilot: access to one part of your
          operation, at Criateur’s cost.
        </p>
        <SiteLink
          href="/company/pilot-programme"
          onNavigate={onNavigate}
          className="mt-5 inline-block text-[15px] font-semibold text-wb-mint hover:text-white"
        >
          Learn about the Pilot Programme <span aria-hidden="true">→</span>
        </SiteLink>
      </Band>
    </main>
  );
}
