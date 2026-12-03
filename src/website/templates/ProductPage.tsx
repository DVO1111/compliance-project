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
} from '../sections';

export interface ProductPageContent {
  /** Path from WB-SEO, e.g. "/products/batch-records". */
  path: string;
  hero: HeroContent;
  problem: { label: string; headingLines: string[]; body: string };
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
      <StatementBand
        label={content.problem.label}
        headingLines={content.problem.headingLines}
        body={content.problem.body}
      />
      <HowItWorksBand heading={content.howItWorks.heading} rows={content.howItWorks.rows} />
      <RelatedBand content={content.related} onNavigate={onNavigate} />
      <ClosingBand onNavigate={onNavigate} />
    </main>
  );
}
