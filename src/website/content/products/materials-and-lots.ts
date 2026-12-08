/**
 * /products/materials-and-lots — WB-P03.
 *
 * Copy transcribed from the frame. Two lines state hard enforcement — "This is
 * a hard block, enforced on the server" and "an expired lot cannot be
 * dispensed" — and both describe real refusals in the product. Do not soften
 * them into intentions.
 */

import type { ProductPageContent } from '../../templates/ProductPage';

const materialsAndLots: ProductPageContent = {
  path: '/products/materials-and-lots',

  hero: {
    visual: {
      src: '/website/heroes/products-materials-and-lots-hero.webp',
      alt:
        'A materials list showing each lot with its supplier and state: three quarantined and ' +
        'blocked from dispensing, one under test, one on hold for a certificate discrepancy, ' +
        'and sixteen approved.',
    },
    breadcrumb: [
      { label: 'Products', href: '/products' },
      { label: 'Materials and Lots', href: '/products/materials-and-lots' },
    ],
    title: 'Quality starts at the gate, not the production line.',
    standfirst: 'Nothing reaches dispensing without clearing it.',
    status: {
      label: 'STATUS',
      detail: 'In build. Shown in the pilot from November.',
    },
  },

  problem: {
    label: 'The problem',
    lines: [
      { text: 'A finished product is only as good as what went into it.', size: 'heading' },
      {
        text: 'A paracetamol tablet has five or six ingredients. Each arrives with its own certificate. Each needs its own decision.',
        size: 'body',
      },
    ],
  },

  howItWorks: {
    heading: 'How it works',
    rows: [
      {
        title: 'Material master and lots.',
        paras: [
          'Every material, with its specification. Every receipt becomes a lot with an internal number and the supplier’s batch reference.',
        ],
      },
      {
        title: 'Quarantine on receipt.',
        paras: [
          'Received material is held. It cannot be dispensed until it is released. This is a hard block, enforced on the server.',
        ],
      },
      {
        title: 'Supplier certificate of analysis.',
        paras: [
          'The supplier’s certificate is captured against the lot and checked against your specification, not just filed.',
          'A discrepancy is surfaced. A confirmed discrepancy raises a deviation and notifies procurement and QA.',
        ],
      },
      {
        title: 'Testing and release.',
        paras: [
          'Tests are assigned per material. Results are reviewed by a second person, who is not the analyst. QA makes the release decision.',
          'Conditional release is possible where your process allows it, with a documented reason and a named authoriser.',
        ],
      },
      {
        title: 'Rejection.',
        paras: [
          'A rejected lot records its disposition: return to supplier, destruction, or downgrade to a non-critical use.',
        ],
      },
      {
        title: 'Retest.',
        paras: ['Retest dates are tracked, and an expired lot cannot be dispensed.'],
      },
    ],
  },

  related: {
    connectsTo: [
      {
        label: 'Batch Records (dispensing links the lot to the batch)',
        href: '/products/batch-records',
      },
      { label: 'Deviations and CAPA', href: '/products/deviations-and-capa' },
      { label: 'Lot Genealogy', href: '/platform/lot-genealogy' },
      { label: 'Roles and Permissions', href: '/platform/roles-and-permissions' },
    ],
    configure: 'Materials and specifications. Tests per material. Who can release.',
    notYet: 'Supplier qualification and a supplier portal are planned, not in this release.',
  },
};

export default materialsAndLots;
