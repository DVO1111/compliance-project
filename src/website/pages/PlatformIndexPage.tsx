/**
 * /platform — WB-L00.
 *
 * The shortest page in the design: a hero, four assertions, and the closing
 * band. It links to none of the nine Platform pages.
 *
 * THAT IS THE FRAME, NOT AN OVERSIGHT HERE. Every other section index lists
 * its children; this one makes four claims about the engine and stops. The
 * nine Platform pages are reachable from the Platform menu, which is where
 * the design puts them. Adding a link list to "fix" the inconsistency would
 * be inventing a page the designer did not draw — if it turns out to be an
 * omission in the design, it should be fixed there and then here.
 *
 * Copy transcribed from the frame.
 */

import type { NavigateHandler } from '../SiteLink';
import { AssertionsBand, ClosingBand, PageHero } from '../sections';

export default function PlatformIndexPage({ onNavigate }: { onNavigate?: NavigateHandler }) {
  return (
    <main>
      <PageHero
        content={{
          breadcrumb: [{ label: 'Platform', href: '/platform' }],
          title: 'The engine underneath is the point.',
          standfirst: 'Anyone can build a form. The difficulty is making the rules hold.',
          visual: {
            src: '/website/heroes/platform-hero.webp',
            alt:
              'The Criateur dashboard: batches in progress, open deviations, licences expiring ' +
              'and inspection readiness above a list of batches and their states, with a ' +
              'right-first-time trend and notices that a line clearance passed with two ' +
              'signatures and an approval was signed.',
          },
        }}
        onNavigate={onNavigate}
      />

      <AssertionsBand
        lines={[
          'Every gate is enforced on the server, not the screen.',
          'Every signature is bound to what was signed.',
          'Every action is in the audit trail.',
          'Every process is yours.',
        ]}
      />

      <ClosingBand onNavigate={onNavigate} />
    </main>
  );
}
