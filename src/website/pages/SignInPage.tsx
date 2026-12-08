/**
 * /sign-in — WB-A01.
 *
 * The shortest frame in the design: header, a sign-in card, footer. No hero
 * and no closing band.
 *
 * THIS IS THE MARKETING SITE'S SIGN-IN SCREEN, NOT THE APPLICATION'S. The
 * running app already has its own authentication, and nothing here replaces
 * it or talks to Supabase. The page takes an optional `onSignIn`; without
 * one it says so rather than appearing to authenticate anybody. When the new
 * site is mounted, this should either hand off to the app's existing sign-in
 * or be given that handler — it must not grow a second auth path of its own.
 *
 * Copy transcribed from the frame.
 */

import { useState, type FormEvent } from 'react';
import SiteLink, { type NavigateHandler } from '../SiteLink';
import { Band } from '../sections';
import { ROUTES } from '../nav';

const FIELD =
  'mt-1.5 w-full rounded-lg border border-wb-chip-border bg-white px-3.5 py-2.5 text-[15px] text-wb-ink outline-none focus:border-wb-green';

export default function SignInPage({
  onNavigate,
  onSignIn,
}: {
  onNavigate?: NavigateHandler;
  onSignIn?: (email: string, password: string) => Promise<void>;
}) {
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get('email') ?? '');
    const password = String(data.get('password') ?? '');
    if (!onSignIn) {
      setNotice(
        'This page is not connected to authentication. Sign in through the application instead.',
      );
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      await onSignIn(email, password);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'That did not work. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <Band tone="white" className="py-20">
        <div className="mx-auto w-full max-w-[420px]">
          <h1 className="font-display text-[clamp(26px,3.2vw,32px)] font-semibold text-wb-ink">
            Sign in to Criateur
          </h1>

          <form onSubmit={submit} className="mt-8">
            <label className="block">
              <span className="text-[13px] font-semibold text-wb-ink">Work email</span>
              <input name="email" type="email" required autoComplete="email" className={FIELD} />
            </label>

            <label className="mt-5 block">
              <span className="text-[13px] font-semibold text-wb-ink">Password</span>
              <input
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className={FIELD}
              />
            </label>

            {notice && (
              <p role="status" className="mt-4 text-[13px] text-wb-ink-muted">
                {notice}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="mt-6 w-full rounded-lg bg-wb-green px-5 py-3 text-[15px] font-semibold text-white hover:bg-wb-green-hover disabled:opacity-60"
            >
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          {/*  No /forgot-password page exists in WB-SEO, and recovery is the
              application's, not this site's. Rendered as text rather than a
              link that would go nowhere. */}
          <p className="mt-5 text-[13px] text-wb-ink-muted">Forgot your password?</p>

          <p className="mt-8 border-t border-black/10 pt-6 text-[13px] text-wb-body">
            Not a customer yet?{' '}
            <SiteLink
              href={ROUTES.requestDemo}
              onNavigate={onNavigate}
              className="font-semibold text-wb-ink hover:text-wb-green"
            >
              Request a Demo <span aria-hidden="true">→</span>
            </SiteLink>
          </p>
        </div>
      </Band>
    </main>
  );
}
