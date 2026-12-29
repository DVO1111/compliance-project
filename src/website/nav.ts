/**
 * The website's information architecture.
 *
 * ONE SOURCE FOR TWO SURFACES. The header's six dropdowns and the footer's six
 * columns are the same six groups, in the same order, with the same links —
 * that is true in the design and it has to stay true in the code, because a
 * nav that disagrees with its own footer is the kind of defect nobody files
 * and everybody notices. Both read this file.
 *
 * WHERE EACH FIELD COMES FROM
 * ---------------------------
 *  - `href` is from WB-SEO (node 579:12434), the design's own page map, which
 *    assigns every page a URL. Nothing here is invented; if a path is not on
 *    that map it is not in this file.
 *  - `label` is from the footer columns (node 574:952).
 *  - `blurb`, `eyebrow` and `heading` are from the six open-menu frames
 *    (WB-N01 … WB-N06). They appear only in the dropdowns; the footer shows
 *    labels alone.
 *
 * The blurbs are the designer's copy, not a paraphrase. Several of them make
 * claims about what the product does ("Append-only, hash-chained, verifiable
 * on demand"), so they are quoted exactly rather than tidied, and any edit to
 * them is a content decision rather than a code one.
 */

export interface WebsiteLink {
  label: string;
  href: string;
  /** Shown in the header dropdown, under the label. Not used in the footer. */
  blurb?: string;
}

export interface NavGroup {
  /** Stable key for React and for aria wiring. */
  id: string;
  /** The word in the header bar, and the footer column heading. */
  label: string;
  /** The group's own index page. */
  href: string;
  /** Mono label at the top-left of the open dropdown, e.g. "[ PRODUCTS ]". */
  eyebrow: string;
  /** Display line beneath it, e.g. "What you use." */
  heading: string;
  items: WebsiteLink[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'products',
    label: 'Products',
    href: '/products',
    eyebrow: '[ PRODUCTS ]',
    heading: 'What you use.',
    items: [
      { label: 'Batch Records', href: '/products/batch-records', blurb: 'Stage-by-stage execution with dual sign-off.' },
      { label: 'Master Formula', href: '/products/master-formula', blurb: 'Versioned stages, materials and parameters per product.' },
      { label: 'Materials and Lots', href: '/products/materials-and-lots', blurb: 'Receipt, quarantine, testing and release.' },
      { label: 'Deviations and CAPA', href: '/products/deviations-and-capa', blurb: 'Raise it, investigate it, close it with evidence.' },
      { label: 'Batch Release', href: '/products/batch-release', blurb: 'Configurable blocks and warnings, QA-signed.' },
      { label: 'Certificate of Analysis', href: '/products/certificate-of-analysis', blurb: 'Generated in one action, verified by QR code.' },
      { label: 'Documents and Training', href: '/products/documents-and-training', blurb: 'SOPs, acknowledgement and signing authority.' },
      { label: 'Regulatory Submissions', href: '/products/regulatory-submissions', blurb: 'NAPAMS lifecycle and CTD dossiers.' },
      { label: 'Licences and Registrations', href: '/products/licences-and-registrations', blurb: 'Renewals, markets and import permits.' },
      { label: 'Facility Monitoring', href: '/products/facility-monitoring', blurb: 'Environmental, cleaning, water and pest control.' },
    ],
  },
  {
    id: 'platform',
    label: 'Platform',
    href: '/platform',
    eyebrow: '[ PLATFORM ]',
    heading: 'What it is built on.',
    items: [
      { label: 'Lifecycle Engine', href: '/platform/lifecycle-engine', blurb: 'States, transitions and approvals as configuration.' },
      { label: 'Electronic Signatures', href: '/platform/electronic-signatures', blurb: 'Re-authentication and a declared meaning.' },
      { label: 'Audit Trail', href: '/platform/audit-trail', blurb: 'Append-only, hash-chained, verifiable on demand.' },
      { label: 'Lot Genealogy', href: '/platform/lot-genealogy', blurb: 'Forward and backward trace from one chain of records.' },
      { label: 'Record Locking', href: '/platform/record-locking', blurb: 'Approved records cannot be altered.' },
      { label: 'Roles and Permissions', href: '/platform/roles-and-permissions', blurb: 'Authority per step, not per page.' },
      { label: 'Configuration', href: '/platform/configuration', blurb: 'Your sequences, your rules, your templates.' },
      { label: 'Evidence Export', href: '/platform/evidence-export', blurb: 'Sealed packages for inspectors and auditors.' },
      { label: 'Security and Tenant Isolation', href: '/platform/security-and-tenant-isolation', blurb: 'How your data is kept apart.' },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    href: '/solutions',
    eyebrow: '[ SOLUTIONS ]',
    heading: 'What problem it solves.',
    items: [
      { label: 'Inspection Readiness', href: '/solutions/inspection-readiness', blurb: 'Be ready before the inspector arrives.' },
      { label: 'Batch Release Control', href: '/solutions/batch-release-control', blurb: 'No release unless the chain is intact.' },
      { label: 'End-to-End Traceability', href: '/solutions/end-to-end-traceability', blurb: 'From supplier lot to certificate.' },
      { label: 'Deviation to CAPA', href: '/solutions/deviation-to-capa', blurb: 'Close the loop with evidence, not reminders.' },
      { label: 'Licence and Registration Tracking', href: '/solutions/licence-and-registration-tracking', blurb: 'No expiry surprises.' },
      { label: 'Training Compliance', href: '/solutions/training-compliance', blurb: 'Only trained people sign.' },
      { label: 'Contract Manufacturing', href: '/solutions/contract-manufacturing', blurb: 'Keep each customer’s batches separate.' },
      { label: 'Calibration and Cleaning Control', href: '/solutions/calibration-and-cleaning-control', blurb: 'Instruments and lines verified before use.' },
    ],
  },
  {
    id: 'industries',
    label: 'Industries',
    href: '/industries',
    eyebrow: '[ INDUSTRIES ]',
    heading: 'Who it is for.',
    items: [
      { label: 'Pharmaceuticals', href: '/industries/pharmaceuticals', blurb: 'GMP, batch release and NAFDAC obligations.' },
      { label: 'Herbal and Nutraceuticals', href: '/industries/herbal-and-nutraceuticals', blurb: 'Registration, quality and traceability for natural products.' },
      { label: 'Food and Beverage', href: '/industries/food-and-beverage', blurb: 'NAFDAC, SON and the supplier chain.' },
      { label: 'Cosmetics and Personal Care', href: '/industries/cosmetics-and-personal-care', blurb: 'Registration, labelling and batch control.' },
      { label: 'Contract Manufacturers', href: '/industries/contract-manufacturers', blurb: 'Production for others, accountability to all of them.' },
      { label: 'Multi-product Manufacturers', href: '/industries/multi-product-manufacturers', blurb: 'Changeovers, clearance and cross-contamination control.' },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    href: '/resources',
    eyebrow: '[ RESOURCES ]',
    heading: 'What you can learn here.',
    items: [
      { label: 'Blog', href: '/resources/blog', blurb: 'Practical writing on GMP, quality and regulatory work.' },
      { label: 'Guides', href: '/resources/guides', blurb: 'Step-by-step guides for quality and regulatory teams.' },
      { label: 'Regulatory Explainers', href: '/resources/regulatory-explainers', blurb: 'NAFDAC, SON and MANCAP, in plain language.' },
      { label: 'Checklists and Templates', href: '/resources/checklists-and-templates', blurb: 'Working documents you can use today.' },
      { label: 'Glossary', href: '/resources/glossary', blurb: 'The terms of regulated manufacturing, defined precisely.' },
      { label: 'Product Updates', href: '/resources/product-updates', blurb: 'What shipped, what is in build, what is planned.' },
      { label: 'Help Centre', href: '/resources/help-centre', blurb: 'Documentation for people using Criateur.' },
      { label: 'Webinars', href: '/resources/webinars', blurb: 'Sessions with practitioners, when we run them.' },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    href: '/company',
    eyebrow: '[ COMPANY ]',
    heading: 'Who is behind it.',
    items: [
      { label: 'About Criateur', href: '/company/about-criateur', blurb: 'Why we are building this, and why here.' },
      { label: 'Our Approach', href: '/company/our-approach', blurb: 'How the product is made, and who tests it.' },
      { label: 'Pilot Programme', href: '/company/pilot-programme', blurb: 'How a manufacturer starts working with us.' },
      { label: 'Careers', href: '/company/careers', blurb: 'Working at Criateur.' },
      { label: 'Contact', href: '/company/contact', blurb: 'Reach the team.' },
      { label: 'Security and Trust', href: '/company/security-and-trust', blurb: 'What we do, and what we do not claim.' },
      { label: 'Legal and Privacy', href: '/company/legal-and-privacy', blurb: 'Privacy Policy and Terms of Use.' },
    ],
  },
];

/** The three standing routes that are not inside a group. */
export const ROUTES = {
  home: '/',
  signIn: '/sign-in',
  requestDemo: '/request-a-demo',
} as const;

export const SITE_TAGLINE = 'The operating system for regulated manufacturing.';
export const SITE_LOCATION = 'Lagos, Nigeria';
export const SITE_COPYRIGHT = '© 2026 Criateur. Lagos, Nigeria.';

/**
 * The footer's bottom bar.
 *
 * /privacy-policy NOW EXISTS — the design added WB-C09 — so the Privacy
 * Policy link points at it. /terms-of-use still has no page, so that link
 * continues to point at Legal and Privacy, which the Company menu describes
 * as "Privacy Policy and Terms of Use". Pointing it at a URL that would 404
 * is the thing being avoided, and that has not changed for Terms.
 *
 * Cookie Settings has no page and should not have one: it opens the consent
 * UI. There is no consent UI yet, so it is deliberately absent from this list
 * rather than present and inert. Add it when there is something to open.
 */
export const FOOTER_LEGAL: WebsiteLink[] = [
  { label: 'Privacy Policy', href: '/company/privacy-policy' },
  { label: 'Terms of Use', href: '/company/legal-and-privacy' },
];
