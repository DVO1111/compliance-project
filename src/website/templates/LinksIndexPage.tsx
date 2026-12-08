/**
 * The section-index template — WB-S00, WB-I00, WB-R00, WB-C00.
 *
 * Four of the six nav groups land on a page of exactly this shape: a hero, a
 * list of the group's pages with a one-line description each, and the closing
 * band. The list is the page; there is no other content.
 *
 * NOT USED BY THE OTHER TWO INDEXES, and that is the design's doing rather
 * than an omission here. WB-P00 (Products) groups its ten pages under four
 * headings, and WB-L00 (Platform) carries four statements and links to
 * nothing at all. Forcing either into this template would mean inventing
 * structure the frames do not have.
 *
 * The template owns no copy.
 */

import type { NavigateHandler } from '../SiteLink';
import SiteLink from '../SiteLink';
import { Band, ClosingBand, PageHero, type HeroContent } from '../sections';

export interface IndexLink {
  label: string;
  href: string;
  /** The one-line description the frame sets under each link. */
  blurb: string;
}

export interface LinksIndexContent {
  path: string;
  hero: HeroContent;
  links: IndexLink[];
}

export default function LinksIndexPage({
  content,
  onNavigate,
}: {
  content: LinksIndexContent;
  onNavigate?: NavigateHandler;
}) {
  return (
    <main>
      <PageHero content={content.hero} onNavigate={onNavigate} />
      <Band tone="white" className="py-16">
        <ul className="flex flex-col">
          {content.links.map((l) => (
            <li key={l.href} className="border-t border-black/10 last:border-b">
              {/*  The whole row is the link, not just the title: a list whose
                  descriptions are dead text makes the target a 20px-tall line
                  of type. Block display plus padding gives a full-width,
                  comfortably tall hit area on a phone. */}
              <SiteLink
                href={l.href}
                onNavigate={onNavigate}
                className="group flex flex-col gap-1.5 py-6 md:flex-row md:items-baseline md:gap-10"
              >
                <span className="w-full shrink-0 text-[17px] font-semibold text-wb-ink group-hover:text-wb-green md:w-[367px]">
                  {l.label} <span aria-hidden="true">→</span>
                </span>
                <span className="min-w-0 flex-1 text-[15px] leading-relaxed text-wb-body">
                  {l.blurb}
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </Band>
      <ClosingBand onNavigate={onNavigate} />
    </main>
  );
}
