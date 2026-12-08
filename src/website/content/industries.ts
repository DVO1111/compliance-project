/**
 * The six industry pages — WB-I01 … WB-I06.
 *
 * Copy transcribed from the frames.
 *
 * Each page's "What we are still building" callout is specific to that
 * industry, and they are not interchangeable: pharmaceuticals names
 * pharmacovigilance and recall, food and beverage names allergen management
 * and supplier qualification, cosmetics names labelling compliance. Those
 * are the gaps a buyer in each sector would ask about, which is why the
 * design puts them on the page rather than leaving them to a sales call.
 *
 * WB-I06 carries no such callout. That is the frame, not an omission here.
 */

import type { IndustryPageContent } from '../templates/IndustryPage';

const crumb = (label: string, href: string) => [
  { label: 'Industries', href: '/industries' },
  { label, href },
];

const STILL_BUILDING = '[ WHAT WE ARE STILL BUILDING ]';

export const pharmaceuticals: IndustryPageContent = {
  path: '/industries/pharmaceuticals',
  hero: {
    breadcrumb: crumb('Pharmaceuticals', '/industries/pharmaceuticals'),
    title: 'Built around how a pharmaceutical quality operation runs.',
    standfirst: 'Including the parts that only matter when something goes wrong.',
    visual: {
      src: '/website/heroes/industries-pharmaceuticals-hero.webp',
      alt:
        'A batch record open on a tablet at the wet granulation stage, with in-process readings being entered against their limits.',
    },
  },
  answerTo: {
    label: 'What you answer to',
    lines: [
      {
        text: 'NAFDAC for registration, GMP inspection and post-market obligations. PCN for the pharmacy side. Multinational partners who audit. WHO prequalification for the companies who pursue it.',
        size: 'body',
      },
    ],
  },
  does: {
    heading: 'What Criateur does',
    points: [
      'Batch records in your stages, with line clearance, in-process control and yield reconciliation.',
      'Materials held in quarantine until tested and released.',
      'Deviations and CAPA connected to the batch they came from.',
      'Release gated by the conditions you define.',
      'Certificates of Analysis generated from the results.',
      'NAPAMS tracking and CTD dossiers with completeness checks.',
      'GMP inspection readiness with an evidence pack.',
    ],
  },
  after: [
    {
      kind: 'stillBuilding',
      label: STILL_BUILDING,
      body: 'The manufacturing layer is in build and enters pilot use in November. Pharmacovigilance and recall are planned, not in this release.',
    },
  ],
};

export const herbalAndNutraceuticals: IndustryPageContent = {
  path: '/industries/herbal-and-nutraceuticals',
  hero: {
    visual: {
      src: '/website/heroes/industries-herbal-and-nutraceuticals-hero.webp',
      alt:
        'A quarantined material lot, blocked from dispensing and production until QC releases ' +
        'it, with the four things its release is waiting on listed beneath.',
    },
    breadcrumb: crumb('Herbal and Nutraceuticals', '/industries/herbal-and-nutraceuticals'),
    title: 'Natural products still need a chain of evidence.',
    standfirst: 'Variable raw materials make traceability more important, not less.',
  },
  answerTo: {
    label: 'What you answer to',
    lines: [
      {
        text: 'NAFDAC for registration and GMP. SON standards where they apply.',
        size: 'body',
      },
    ],
  },
  does: {
    heading: 'What Criateur does',
    points: [
      'Raw materials, often variable and sourced from many suppliers, received into quarantine, tested against your specification and traced to every batch they enter.',
      'Product registration and renewals tracked, with expiry blocking release.',
      'Batch records in the stages your process actually has.',
      'Documents and training for the people on the line.',
    ],
  },
  after: [
    {
      kind: 'stillBuilding',
      label: STILL_BUILDING,
      body: 'The manufacturing layer is in build and enters pilot use in November.',
    },
  ],
};

export const foodAndBeverage: IndustryPageContent = {
  path: '/industries/food-and-beverage',
  hero: {
    visual: {
      src: '/website/heroes/industries-food-and-beverage-hero.webp',
      alt:
        'A facility logs screen for environmental monitoring, cleaning, water and pest control, ' +
        'with results outside action limits and overdue cleans flagged against each area.',
    },
    breadcrumb: crumb('Food and Beverage', '/industries/food-and-beverage'),
    title: 'Two regulators. Two rhythms.',
    standfirst: 'Kept apart, because they are apart.',
  },
  answerTo: {
    label: 'What you answer to',
    lines: [
      {
        text: 'NAFDAC registration and inspection. SON for MANCAP and NIS standards, with quarterly inspections that are sometimes unannounced. Retail and export customers who audit.',
        size: 'body',
      },
    ],
  },
  does: {
    heading: 'What Criateur does',
    points: [
      'NAFDAC and SON tracked on their own rhythms in the licence vault.',
      'Material lots traced from receipt into every batch.',
      'Facility monitoring: environmental logs, cleaning records, water treatment and pest control.',
      'Line clearance and changeover verification between products.',
      'Training and personnel certificates, including medical fitness and food handler certificates.',
    ],
  },
  after: [
    {
      kind: 'stillBuilding',
      label: STILL_BUILDING,
      body: 'Allergen management, supplier qualification and recall are planned, not in this release.',
    },
  ],
};

export const cosmeticsAndPersonalCare: IndustryPageContent = {
  path: '/industries/cosmetics-and-personal-care',
  hero: {
    visual: {
      src: '/website/heroes/industries-cosmetics-and-personal-care-hero.webp',
      alt:
        'A product registry listing each product with its lifecycle stage, registration status ' +
        'and what it is permitted to do — marketed, registration pending, blocked or ' +
        'discontinued.',
    },
    breadcrumb: crumb('Cosmetics and Personal Care', '/industries/cosmetics-and-personal-care'),
    title:
      'Registration and batch control, without the pharmaceutical overhead you do not need.',
    standfirst: 'The parts of the chain that apply to you, configured to your process.',
  },
  answerTo: {
    label: 'What you answer to',
    lines: [{ text: 'NAFDAC registration and inspection.', size: 'body' }],
  },
  does: {
    heading: 'What Criateur does',
    points: [
      'Product registry and registration renewals, with expiry blocking release.',
      'Batch records configured to your stages, which will be shorter than a tablet’s.',
      'Materials in quarantine and traced to batches.',
      'Documents and training.',
      'Certificates generated from batch results.',
    ],
  },
  after: [
    {
      kind: 'stillBuilding',
      label: STILL_BUILDING,
      body: 'Labelling compliance checks are planned, not in this release. The manufacturing layer is in build and enters pilot use in November.',
    },
  ],
};

export const contractManufacturers: IndustryPageContent = {
  path: '/industries/contract-manufacturers',
  hero: {
    visual: {
      src: '/website/heroes/industries-contract-manufacturers-hero.webp',
      alt:
        'A product record showing its manufacturing arrangement set to "made here for a ' +
        'customer", with the customers on record and the contract manufacturing agreement ' +
        'attached.',
    },
    breadcrumb: crumb('Contract Manufacturers', '/industries/contract-manufacturers'),
    title: 'The customer’s product. Your obligation.',
    standfirst: 'Records that keep each customer’s work clear.',
  },
  answerTo: {
    label: 'What you answer to',
    lines: [
      {
        text: 'The regulator, and every customer whose product you make. Each of them may audit you.',
        size: 'body',
      },
    ],
  },
  does: {
    heading: 'What Criateur does',
    points: [
      'A customer on every batch. Traces and lists filtered by customer.',
      'Line clearance and changeover verification between customers’ products.',
      'Licence and registration tracking per product.',
      'Evidence packs for a customer’s audit.',
    ],
  },
  after: [
    {
      //  The same disclosure WB-S07 makes. See the template's note.
      kind: 'statement',
      label: 'Be clear about what this is',
      lines: [
        {
          text: 'Customer separation is a field and a filter, not a separate system for each customer. It does not restrict one user’s access to another customer’s records.',
          size: 'body',
        },
      ],
    },
  ],
};

export const multiProductManufacturers: IndustryPageContent = {
  path: '/industries/multi-product-manufacturers',
  hero: {
    visual: {
      src: '/website/heroes/industries-multi-product-manufacturers-hero.webp',
      alt:
        'A line clearance blocked after a failed changeover verification: the swab result is ' +
        'over limit, so the line cannot be signed off or dispensed into until it is re-tested.',
    },
    breadcrumb: crumb('Multi-product Manufacturers', '/industries/multi-product-manufacturers'),
    title: 'The line is shared. The risk is not.',
    standfirst: 'Every changeover is a place where one product could end up in another.',
  },
  answerTo: {
    label: 'What you answer to',
    lines: [
      {
        text: 'GMP expectations for clearance and cross-contamination. Customer and regulator audits.',
        size: 'body',
      },
    ],
  },
  does: {
    heading: 'What Criateur does',
    points: [
      'Line clearance with two signatures that block dispensing until complete.',
      'Changeover verification results required before clearance finishes. A positive or inconclusive result blocks the line and raises a deviation.',
      'Cleaning records linked to environmental results for the same zone and date.',
      'Equipment calibration lockout.',
    ],
  },
  //  No trailing block on this frame.
};

export const INDUSTRY_PAGES: IndustryPageContent[] = [
  pharmaceuticals,
  herbalAndNutraceuticals,
  foodAndBeverage,
  cosmeticsAndPersonalCare,
  contractManufacturers,
  multiProductManufacturers,
];
