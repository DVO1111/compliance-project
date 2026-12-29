/**
 * The Company page template — WB-C01 … WB-C08.
 *
 * Like the Resources family, these eight pages are doing different jobs, so
 * the template is a hero, an ordered list of blocks, and usually the closing
 * band. Which blocks a page has is content.
 *
 * WB-C08 (Legal and Privacy) is the only page on the whole site with no
 * closing band — it goes straight from its content to the footer, which is
 * right for a page of legal links. Hence `closing`.
 *
 * Several of these pages carry the designer's placeholders in square
 * brackets: advisor names, email addresses, hosting details, company
 * registration. They are transcribed rather than filled in. Inventing an
 * advisor, an address or a security contact for a real company would be
 * worse than showing plainly that it is still to be written.
 */

import type { NavigateHandler } from '../SiteLink';
import {
  ClosingBand,
  HowItWorksBand,
  NoteBand,
  PageHero,
  ProseBand,
  StatementBand,
  StepsBand,
  type HeroContent,
  type HowItWorksRow,
  type StatementLine,
} from '../sections';

export type CompanyBlock =
  /** Running prose with no label. */
  | { kind: 'prose'; lines: StatementLine[] }
  /** A label in the left column with its statement beside it. */
  | { kind: 'statement'; label: string; lines: StatementLine[] }
  /** A definition list: principles, what we do, contact rows, legal documents. */
  | { kind: 'rows'; heading?: string; tone?: 'cream' | 'white'; rows: HowItWorksRow[] }
  /** WB-C04's numbered pilot sequence. */
  | { kind: 'steps'; heading: string; steps: { title: string; body: string }[] }
  /** A small labelled note. */
  | { kind: 'note'; label: string; body: string };

export interface CompanyPageContent {
  path: string;
  hero: HeroContent;
  blocks: CompanyBlock[];
  /** False only for WB-C08. Defaults to true. */
  closing?: boolean;
}

export default function CompanyPage({
  content,
  onNavigate,
}: {
  content: CompanyPageContent;
  onNavigate?: NavigateHandler;
}) {
  return (
    <main>
      <PageHero content={content.hero} onNavigate={onNavigate} />
      {content.blocks.map((b, i) => {
        switch (b.kind) {
          case 'prose':
            return <ProseBand key={i} lines={b.lines} />;
          case 'statement':
            return <StatementBand key={i} label={b.label} lines={b.lines} />;
          case 'rows':
            return (
              <HowItWorksBand
                key={i}
                heading={b.heading}
                rows={b.rows}
                tone={b.tone ?? 'cream'}
                onNavigate={onNavigate}
              />
            );
          case 'steps':
            return <StepsBand key={i} heading={b.heading} steps={b.steps} />;
          case 'note':
            return <NoteBand key={i} label={b.label} body={b.body} />;
        }
      })}
      {content.closing !== false && <ClosingBand onNavigate={onNavigate} />}
    </main>
  );
}
