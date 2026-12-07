/**
 * The product page template — WB-P01 … WB-P10.
 *
 * Ten pages share this exact band order, confirmed against the design's own
 * frames: Hero, The problem, How it works, Related, Closing. So the template
 * takes content and composes the shared bands rather than each page being
 * laid out by hand.
 *
 * The template owns NO copy. Everything a visitor reads comes from a content
 * file under ../content/products/, because that copy is the designer's and is
 * quoted exactly — several lines make specific claims about what the product
 * does and does not do, and those are not a developer's to paraphrase while
 * moving markup around.
 */

import type { NavigateHandler } from '../SiteLink';
import {
  ClosingBand,
  HowItWorksBand,
  PageHero,
  RelatedBand,
  StatementBand,
  type HeroContent,
  type HowItWorksRow,
  type RelatedContent,
  type StatementLine,
} from '../sections';

export interface ProductPageContent {
  /** Path from WB-SEO, e.g. "/products/batch-records". */
  path: string;
  hero: HeroContent;
  /**
   * OPTIONAL BECAUSE WB-P08 HAS NO PROBLEM BAND. Nine of the ten product
   * frames open with one; Regulatory Submissions goes straight from the hero
   * to How it works. Checked frame by frame rather than assumed from P01,
   * which is how the earlier claim that every page carries one arose.
   */
  problem?: { label: string; lines: StatementLine[] };
  howItWorks: { heading: string; rows: HowItWorksRow[] };
  related: RelatedContent;
}

export default function ProductPage({
  content,
  onNavigate,
}: {
  content: ProductPageContent;
  onNavigate?: NavigateHandler;
}) {
  return (
    <main>
      <PageHero content={content.hero} onNavigate={onNavigate} />
      {content.problem && (
        <StatementBand label={content.problem.label} lines={content.problem.lines} />
      )}
      <HowItWorksBand heading={content.howItWorks.heading} rows={content.howItWorks.rows} />
      <RelatedBand content={content.related} onNavigate={onNavigate} />
      <ClosingBand onNavigate={onNavigate} />
    </main>
  );
}
