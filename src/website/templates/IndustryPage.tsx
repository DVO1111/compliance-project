/**
 * The industry page template — WB-I01 … WB-I06.
 *
 * Hero, "What you answer to" as a statement, "What Criateur does" as a tick
 * list, then an optional trailing block. Three of those four bands are shared
 * with other families; only the trailing block differs by page:
 *
 *   stillBuilding  the dashed callout (I01, I02, I03, I04)
 *   statement      "Be clear about what this is" (I05)
 *   nothing        (I06)
 *
 * WB-I05 and WB-S07 both carry that same limiting paragraph about customer
 * separation being a field and a filter rather than access control. It is
 * written out in both content files rather than shared, because they are two
 * pages making the same disclosure and either could be revised alone.
 *
 * The template owns no copy.
 */

import type { NavigateHandler } from '../SiteLink';
import {
  ChecklistBand,
  ClosingBand,
  PageHero,
  StatementBand,
  StillBuildingBand,
  type HeroContent,
  type StatementLine,
} from '../sections';

export type IndustryBlock =
  | { kind: 'stillBuilding'; label: string; body: string }
  | { kind: 'statement'; label: string; lines: StatementLine[] };

export interface IndustryPageContent {
  path: string;
  hero: HeroContent;
  answerTo: { label: string; lines: StatementLine[] };
  does: { heading: string; points: string[] };
  after?: IndustryBlock[];
}

export default function IndustryPage({
  content,
  onNavigate,
}: {
  content: IndustryPageContent;
  onNavigate?: NavigateHandler;
}) {
  return (
    <main>
      <PageHero content={content.hero} onNavigate={onNavigate} />
      <StatementBand label={content.answerTo.label} lines={content.answerTo.lines} />
      <ChecklistBand label={content.does.heading} points={content.does.points} />
      {content.after?.map((b) =>
        b.kind === 'stillBuilding' ? (
          <StillBuildingBand key={b.label} label={b.label} body={b.body} />
        ) : (
          <StatementBand key={b.label} label={b.label} lines={b.lines} />
        ),
      )}
      <ClosingBand onNavigate={onNavigate} />
    </main>
  );
}
