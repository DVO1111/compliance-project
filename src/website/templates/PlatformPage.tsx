/**
 * The Platform page template — WB-L01 … WB-L09.
 *
 * Nine pages, all of the shape: hero, an optional problem band, one list
 * band, an optional trailing block, closing. What varies is which trailing
 * block, and the design uses three different ones:
 *
 *   statement  "Why it matters" (L01), "The question it answers" (L03),
 *              "What it means" (L07), "What it changes" (L08)
 *   usedBy     "Used by" (L02)
 *   note       "What we do not claim" (L09), "Not yet" (L04)
 *
 * Modelled as a list of blocks rather than three optional fields, because the
 * set is open — the next Platform page may well qualify itself a fourth way —
 * and because a list keeps the page's order explicit in its content file.
 *
 * The list band's heading is content too: eight pages call it "How it works"
 * and WB-L07 calls it "What you can set".
 *
 * The template owns no copy.
 */

import type { NavigateHandler } from '../SiteLink';
import {
  ClosingBand,
  HowItWorksBand,
  NoteBand,
  PageHero,
  StatementBand,
  UsedByBand,
  type HeroContent,
  type HowItWorksRow,
  type StatementLine,
} from '../sections';
import type { WebsiteLink } from '../nav';

export type PlatformBlock =
  | { kind: 'statement'; label: string; lines: StatementLine[] }
  | { kind: 'usedBy'; label: string; links: WebsiteLink[] }
  | { kind: 'note'; label: string; body: string };

export interface PlatformPageContent {
  path: string;
  hero: HeroContent;
  problem?: { label: string; lines: StatementLine[] };
  main: { heading: string; rows: HowItWorksRow[] };
  after?: PlatformBlock[];
}

export default function PlatformPage({
  content,
  onNavigate,
}: {
  content: PlatformPageContent;
  onNavigate?: NavigateHandler;
}) {
  return (
    <main>
      <PageHero content={content.hero} onNavigate={onNavigate} />
      {content.problem && (
        <StatementBand label={content.problem.label} lines={content.problem.lines} />
      )}
      <HowItWorksBand heading={content.main.heading} rows={content.main.rows} />
      {content.after?.map((b) => {
        if (b.kind === 'statement') {
          return <StatementBand key={b.label} label={b.label} lines={b.lines} />;
        }
        if (b.kind === 'usedBy') {
          return (
            <UsedByBand key={b.label} label={b.label} links={b.links} onNavigate={onNavigate} />
          );
        }
        return <NoteBand key={b.label} label={b.label} body={b.body} />;
      })}
      <ClosingBand onNavigate={onNavigate} />
    </main>
  );
}
