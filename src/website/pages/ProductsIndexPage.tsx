/**
 * /products — WB-P00.
 *
 * Does not use LinksIndexPage, because this index does something the other
 * four do not: it groups its ten pages under four headings that name what the
 * group is FOR — "Run the process", "Control quality events", "Stay
 * compliant", "Watch the facility". That grouping is the page's argument, so
 * flattening it into one list would lose the content, not just the layout.
 *
 * The three assertions above the groups are the same ones the home page makes
 * about the chain, stated here as what the products share.
 *
 * Copy transcribed from the frame.
 */

import SiteLink, { type NavigateHandler } from '../SiteLink';
import { AssertionsBand, Band, ClosingBand, PageHero } from '../sections';

interface Group {
  heading: string;
  items: { label: string; href: string; blurb: string }[];
}

const GROUPS: Group[] = [
  {
    heading: 'Run the process',
    items: [
      {
        label: 'Batch Records',
        href: '/products/batch-records',
        blurb: 'Stage-by-stage execution with dual sign-off.',
      },
      {
        label: 'Master Formula',
        href: '/products/master-formula',
        blurb: 'Versioned stages, materials and parameters per product.',
      },
      {
        label: 'Materials and Lots',
        href: '/products/materials-and-lots',
        blurb: 'Receipt, quarantine, testing and release.',
      },
    ],
  },
  {
    heading: 'Control quality events',
    items: [
      {
        label: 'Deviations and CAPA',
        href: '/products/deviations-and-capa',
        blurb: 'Raise it, investigate it, close it with evidence.',
      },
      {
        label: 'Batch Release',
        href: '/products/batch-release',
        blurb: 'Configurable blocks and warnings, QA-signed.',
      },
      {
        label: 'Certificate of Analysis',
        href: '/products/certificate-of-analysis',
        blurb: 'Generated in one action, verified by QR code.',
      },
    ],
  },
  {
    heading: 'Stay compliant',
    items: [
      {
        label: 'Documents and Training',
        href: '/products/documents-and-training',
        blurb: 'SOPs, acknowledgement and signing authority.',
      },
      {
        label: 'Regulatory Submissions',
        href: '/products/regulatory-submissions',
        blurb: 'NAPAMS lifecycle and CTD dossiers.',
      },
      {
        label: 'Licences and Registrations',
        href: '/products/licences-and-registrations',
        blurb: 'Renewals, markets and import permits.',
      },
    ],
  },
  {
    heading: 'Watch the facility',
    items: [
      {
        label: 'Facility Monitoring',
        href: '/products/facility-monitoring',
        blurb: 'Environmental, cleaning, water and pest control.',
      },
    ],
  },
];

export default function ProductsIndexPage({ onNavigate }: { onNavigate?: NavigateHandler }) {
  return (
    <main>
      <PageHero
        content={{
          breadcrumb: [{ label: 'Products', href: '/products' }],
          title: 'Ten products. One record.',
          standfirst: 'Each one works on its own. All of them share the same chain of records.',
          visual: {
            src: '/website/heroes/products-hero.webp',
            alt:
              'A compliance overview for the Ikeja plant: eighteen items in progress, seven deviations, three licences due and a readiness score of 94 per cent, above a list of products showing one released, one awaiting QC and one rejected.',
          },
        }}
        onNavigate={onNavigate}
      />

      <AssertionsBand
        lines={[
          'A deviation raised on the floor is visible at release.',
          'A lapsed licence is visible at dispensing.',
          'A training gap is visible at the signature.',
        ]}
      />

      {GROUPS.map((g) => (
        //  Alternating tone would stripe the page; the design keeps all four
        //  groups on the same ground and separates them by heading alone.
        <Band key={g.heading} tone="cream" className="py-12">
          <h2 className="font-display text-[22px] font-semibold text-wb-ink">{g.heading}</h2>
          <ul className="mt-6 flex flex-col">
            {g.items.map((i) => (
              <li key={i.href} className="border-t border-black/10 last:border-b">
                <SiteLink
                  href={i.href}
                  onNavigate={onNavigate}
                  className="group flex flex-col gap-1.5 py-5 md:flex-row md:items-baseline md:gap-10"
                >
                  <span className="w-full shrink-0 text-[17px] font-semibold text-wb-ink group-hover:text-wb-green md:w-[367px]">
                    {i.label} <span aria-hidden="true">→</span>
                  </span>
                  <span className="min-w-0 flex-1 text-[15px] leading-relaxed text-wb-body">
                    {i.blurb}
                  </span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </Band>
      ))}

      <ClosingBand onNavigate={onNavigate} />
    </main>
  );
}
