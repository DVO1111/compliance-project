/**
 * /products/licences-and-registrations — WB-P09.
 *
 * Copy transcribed from the frame.
 *
 * Its problem band is a single heading-size statement that wraps to two lines
 * in the frame — one text node, not two. Splitting it into two lines here
 * would hard-code a break the design lets the text find on its own.
 *
 * The "Not yet" column on this page is unusually precise: it says what market
 * support IS (record level, per registration) before saying what it is not.
 * That distinction is the honest claim; a shorter version would overstate.
 */

import type { ProductPageContent } from '../../templates/ProductPage';

const licencesAndRegistrations: ProductPageContent = {
  path: '/products/licences-and-registrations',

  hero: {
    visual: {
      src: '/website/heroes/products-licences-and-registrations-hero.webp',
      alt:
        'A licence and permit vault listing NAFDAC, PCN and SON licences with their expiry ' +
        'dates and renewal state — one expired and blocking batches, three escalated, one ' +
        'renewal due.',
    },
    breadcrumb: [
      { label: 'Products', href: '/products' },
      { label: 'Licences and Registrations', href: '/products/licences-and-registrations' },
    ],
    title: 'Know what is due before it is urgent.',
    standfirst: 'Every licence, registration and permit in one register.',
    status: {
      label: 'STATUS',
      detail:
        'Licence vault, product registry and SON compliance are built. Jurisdiction on registrations and import permits are in build.',
    },
  },

  problem: {
    label: 'The problem',
    lines: [
      {
        text: 'A licence that lapses blocks more than paperwork. It blocks release.',
        size: 'heading',
      },
    ],
  },

  howItWorks: {
    heading: 'How it works',
    rows: [
      {
        title: 'The licence vault.',
        paras: [
          'Every NAFDAC and SON licence, registration and certificate in one register. Expiry dates, owners and renewal lead times.',
        ],
      },
      {
        title: 'Renewals start twelve months out.',
        paras: [
          'Preparation begins at twelve months. Initiation at six. A further reminder at three. By ninety days you are already behind.',
        ],
      },
      {
        title: 'Approval cascade.',
        paras: ['Renewals route to the right approvers in order.'],
      },
      {
        title: 'Expiry blocks release.',
        paras: [
          'An expired licence blocks release for that product, unless renewal is in progress or the product is formally discontinued.',
        ],
      },
      {
        title: 'Products as first-class records.',
        paras: [
          'Every product has a lifecycle stage. A product that is not registered cannot have batches released.',
        ],
      },
      {
        title: 'SON on its own rhythm.',
        paras: [
          'MANCAP validity, NIS standards and the quarterly inspection rhythm, tracked alongside NAFDAC and not merged into it.',
        ],
      },
      {
        title: 'Markets.',
        paras: [
          'Each registration records its market (Nigeria, Ghana, South Africa or Kenya) with its own lifecycle and expiry. Renewal alerts run per registration.',
        ],
      },
      {
        title: 'Import permits.',
        paras: ['Tracked as a licence type, with the same renewals and the same expiry blocking.'],
      },
    ],
  },

  related: {
    connectsTo: [
      { label: 'Batch Release', href: '/products/batch-release' },
      { label: 'Regulatory Submissions', href: '/products/regulatory-submissions' },
      { label: 'Master Formula', href: '/products/master-formula' },
    ],
    configure: 'Licence types. Renewal lead times. Approvers.',
    notYet:
      'Market support is at record level: each registration has its own market and its own dates. Rules and obligations per country are planned, not in this release.',
  },
};

export default licencesAndRegistrations;
