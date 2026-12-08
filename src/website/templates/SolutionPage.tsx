/**
 * The Solutions page template — WB-S01 … WB-S08.
 *
 * The most uniform family in the design: all eight pages are hero, the
 * situation/change pair, a list band, one labelled statement, the "Powered
 * by" chips, and the closing band. Only two things vary, and both are
 * content rather than structure:
 *
 *   - the statement's label is "What you can show" on seven pages and
 *     "Be clear about what this is" on WB-S07 (Contract Manufacturing),
 *     which is the page qualifying itself rather than making a claim;
 *   - the "Powered by" band carries a status line on some pages and not
 *     on others.
 *
 * The template owns no copy.
 */

import type { NavigateHandler } from '../SiteLink';
import {
  ClosingBand,
  ChecklistBand,
  PageHero,
  PoweredByBand,
  SituationBand,
  StatementBand,
  type HeroContent,
  type StatementLine,
} from '../sections';
import type { WebsiteLink } from '../nav';

export interface SolutionPageContent {
  path: string;
  hero: HeroContent;
  situation: { label: string; lines: string[] };
  changes: { label: string; lines: string[] };
  /** The ✓ list. The design gives these points no titles. */
  main: { heading: string; points: string[] };
  /** "What you can show", or on WB-S07 "Be clear about what this is". */
  show: { label: string; lines: StatementLine[] };
  poweredBy: { label: string; links: WebsiteLink[]; status?: { label?: string; text: string } };
}

export default function SolutionPage({
  content,
  onNavigate,
}: {
  content: SolutionPageContent;
  onNavigate?: NavigateHandler;
}) {
  return (
    <main>
      <PageHero content={content.hero} onNavigate={onNavigate} />
      <SituationBand situation={content.situation} changes={content.changes} />
      <ChecklistBand label={content.main.heading} points={content.main.points} />
      <StatementBand label={content.show.label} lines={content.show.lines} />
      <PoweredByBand
        label={content.poweredBy.label}
        links={content.poweredBy.links}
        status={content.poweredBy.status}
        onNavigate={onNavigate}
      />
      <ClosingBand onNavigate={onNavigate} />
    </main>
  );
}
