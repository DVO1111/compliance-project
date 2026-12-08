/**
 * The four section-index pages that share LinksIndexPage —
 * WB-S00, WB-I00, WB-R00, WB-C00.
 *
 * Copy transcribed from the frames. The link blurbs here are the INDEX
 * page's own wording and are not always the same sentence the dropdown menu
 * uses for the same destination, so they are written out rather than read
 * from NAV_GROUPS. Where they happen to match, that is the designer's doing.
 *
 * Two heroes deliberately differ from the other two: Resources and Company
 * carry no Request a Demo button, and Company has no standfirst at all. See
 * HeroContent.demo.
 */

import type { LinksIndexContent } from '../templates/LinksIndexPage';

export const solutionsIndex: LinksIndexContent = {
  path: '/solutions',
  hero: {
    breadcrumb: [{ label: 'Solutions', href: '/solutions' }],
    title: 'Start from the problem, not the module.',
    standfirst: 'Eight situations. Each one solved by the same connected record.',
    visual: {
      src: '/website/heroes/solutions-hero.webp',
      alt:
        'An inspection readiness scorecard for the Ikeja plant’s NAFDAC GMP areas: documentation and training ready, calibration in progress and suppliers showing a gap, with a licence renewal timeline beneath it.',
    },
  },
  links: [
    {
      label: 'Inspection Readiness',
      href: '/solutions/inspection-readiness',
      blurb: 'Be ready before the inspector arrives.',
    },
    {
      label: 'Batch Release Control',
      href: '/solutions/batch-release-control',
      blurb: 'No release unless the chain is intact.',
    },
    {
      label: 'End-to-End Traceability',
      href: '/solutions/end-to-end-traceability',
      blurb: 'From supplier lot to certificate.',
    },
    {
      label: 'Deviation to CAPA',
      href: '/solutions/deviation-to-capa',
      blurb: 'Close the loop with evidence, not reminders.',
    },
    {
      label: 'Licence and Registration Tracking',
      href: '/solutions/licence-and-registration-tracking',
      blurb: 'No expiry surprises.',
    },
    {
      label: 'Training Compliance',
      href: '/solutions/training-compliance',
      blurb: 'Only trained people sign.',
    },
    {
      label: 'Contract Manufacturing',
      href: '/solutions/contract-manufacturing',
      blurb: 'Keep each customer’s batches separate.',
    },
    {
      label: 'Calibration and Cleaning Control',
      href: '/solutions/calibration-and-cleaning-control',
      blurb: 'Instruments and lines verified before use.',
    },
  ],
};

export const industriesIndex: LinksIndexContent = {
  path: '/industries',
  hero: {
    breadcrumb: [{ label: 'Industries', href: '/industries' }],
    title: 'For operations that answer to a regulator.',
    standfirst: 'Six kinds of manufacturer. One connected record.',
    visual: {
      src: '/website/heroes/industries-hero.webp',
      alt:
        'A compliance overview for the Ikeja plant: eighteen items in progress, seven deviations, three licences due and a readiness score of 94 per cent, above a list of products showing one released, one awaiting QC and one rejected.',
    },
  },
  links: [
    {
      label: 'Pharmaceuticals',
      href: '/industries/pharmaceuticals',
      blurb: 'GMP, batch release and NAFDAC obligations.',
    },
    {
      label: 'Herbal and Nutraceuticals',
      href: '/industries/herbal-and-nutraceuticals',
      blurb: 'Registration, quality and traceability for natural products.',
    },
    {
      label: 'Food and Beverage',
      href: '/industries/food-and-beverage',
      blurb: 'NAFDAC, SON and the supplier chain.',
    },
    {
      label: 'Cosmetics and Personal Care',
      href: '/industries/cosmetics-and-personal-care',
      blurb: 'Registration, labelling and batch control.',
    },
    {
      label: 'Contract Manufacturers',
      href: '/industries/contract-manufacturers',
      blurb: 'Production for others, accountability to all of them.',
    },
    {
      label: 'Multi-product Manufacturers',
      href: '/industries/multi-product-manufacturers',
      blurb: 'Changeovers, clearance and cross-contamination control.',
    },
  ],
};

export const resourcesIndex: LinksIndexContent = {
  path: '/resources',
  hero: {
    breadcrumb: [{ label: 'Resources', href: '/resources' }],
    title: 'Practical, specific, written by people who do this work.',
    standfirst: 'For quality and regulatory teams in Nigeria.',
    demo: false,
  },
  links: [
    {
      label: 'Blog',
      href: '/resources/blog',
      blurb: 'Practical writing on GMP, quality and regulatory work.',
    },
    {
      label: 'Guides',
      href: '/resources/guides',
      blurb: 'Step-by-step guides for quality and regulatory teams.',
    },
    {
      label: 'Regulatory Explainers',
      href: '/resources/regulatory-explainers',
      blurb: 'NAFDAC, SON and MANCAP, in plain language.',
    },
    {
      label: 'Checklists and Templates',
      href: '/resources/checklists-and-templates',
      blurb: 'Working documents you can use today.',
    },
    {
      label: 'Glossary',
      href: '/resources/glossary',
      blurb: 'The terms of regulated manufacturing, defined precisely.',
    },
    {
      label: 'Product Updates',
      href: '/resources/product-updates',
      blurb: 'What shipped, what is in build, what is planned.',
    },
    {
      label: 'Help Centre',
      href: '/resources/help-centre',
      blurb: 'Documentation for people using Criateur.',
    },
    {
      label: 'Webinars',
      href: '/resources/webinars',
      blurb: 'Sessions with practitioners, when we run them.',
    },
  ],
};

export const companyIndex: LinksIndexContent = {
  path: '/company',
  hero: {
    breadcrumb: [{ label: 'Company', href: '/company' }],
    title: 'The people and the thinking behind Criateur.',
    //  No standfirst and no demo button on this frame.
    demo: false,
  },
  links: [
    {
      label: 'About Criateur',
      href: '/company/about-criateur',
      blurb: 'Why we are building this, and why here.',
    },
    {
      label: 'Our Approach',
      href: '/company/our-approach',
      blurb: 'How the product is made, and who tests it.',
    },
    {
      label: 'Advisors',
      href: '/company/advisors',
      blurb: 'The practitioners who review our work.',
    },
    {
      label: 'Pilot Programme',
      href: '/company/pilot-programme',
      blurb: 'How a manufacturer starts working with us.',
    },
    { label: 'Careers', href: '/company/careers', blurb: 'Working at Criateur.' },
    { label: 'Contact', href: '/company/contact', blurb: 'Reach the team.' },
    {
      label: 'Security and Trust',
      href: '/company/security-and-trust',
      blurb: 'What we do, and what we do not claim.',
    },
    {
      label: 'Legal and Privacy',
      href: '/company/legal-and-privacy',
      blurb: 'Privacy Policy and Terms of Use.',
    },
  ],
};

export const LINKS_INDEX_PAGES: LinksIndexContent[] = [
  solutionsIndex,
  industriesIndex,
  resourcesIndex,
  companyIndex,
];
