/**
 * The Resources page template — WB-R01 … WB-R08.
 *
 * The least uniform family in the design, because the eight pages are doing
 * genuinely different jobs: three are lists of forthcoming writing, one is a
 * glossary, one is a status table, one is a help-centre contents page, and
 * one (Webinars) is a page that exists to say there are none yet.
 *
 * So the template is a hero, an ordered list of blocks, and the closing band.
 * Which blocks a page has is content.
 *
 * None of these pages carries a Request a Demo button in its hero; they all
 * end with the closing band's one.
 */

import type { NavigateHandler } from '../SiteLink';
import {
  ClosingBand,
  HowItWorksBand,
  NoteBand,
  PageHero,
  ProseBand,
  ResourceListBand,
  StatusTableBand,
  type BuildStatus,
  type HeroContent,
  type StatementLine,
} from '../sections';

export type ResourceBlock =
  /** Running prose with no label — the "we have not written these yet" lines. */
  | { kind: 'prose'; lines: StatementLine[] }
  /** A list of forthcoming material. Not links; see ResourceListBand. */
  | {
      kind: 'list';
      heading: string;
      note?: string;
      items: { title: string; description?: string }[];
    }
  /** The glossary: terms and their definitions. */
  | { kind: 'definitions'; items: { term: string; definition: string }[] }
  /** WB-R06's product status table. */
  | {
      kind: 'statusTable';
      note?: string;
      rows: { name: string; status: BuildStatus }[];
      footnotes?: string[];
    }
  /** A labelled note, e.g. the Help Centre's "Status." and "Need help now?". */
  | { kind: 'note'; label: string; body: string };

export interface ResourcePageContent {
  path: string;
  hero: HeroContent;
  blocks: ResourceBlock[];
}

export default function ResourcePage({
  content,
  onNavigate,
}: {
  content: ResourcePageContent;
  onNavigate?: NavigateHandler;
}) {
  return (
    <main>
      <PageHero content={content.hero} onNavigate={onNavigate} />
      {content.blocks.map((b, i) => {
        switch (b.kind) {
          case 'prose':
            return <ProseBand key={i} lines={b.lines} />;
          case 'list':
            return (
              <ResourceListBand key={i} heading={b.heading} note={b.note} items={b.items} />
            );
          case 'definitions':
            return (
              <HowItWorksBand
                key={i}
                tone="white"
                rows={b.items.map((d) => ({ title: d.term, paras: [d.definition] }))}
              />
            );
          case 'statusTable':
            return (
              <StatusTableBand key={i} note={b.note} rows={b.rows} footnotes={b.footnotes} />
            );
          case 'note':
            return <NoteBand key={i} label={b.label} body={b.body} />;
        }
      })}
      <ClosingBand onNavigate={onNavigate} />
    </main>
  );
}
