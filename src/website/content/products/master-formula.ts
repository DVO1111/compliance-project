/**
 * /products/master-formula — WB-P02.
 *
 * Copy transcribed from the frame, not rewritten. The claims here are specific
 * ("An approved formula cannot be edited") and are statements about how the
 * product behaves; softening one turns a marketing page into a wrong one.
 *
 * This page's problem band leads with the body line and lands on the heading,
 * which is the opposite of P01. That is the design's own arrangement, verified
 * against a render of the frame rather than inferred.
 */

import type { ProductPageContent } from '../../templates/ProductPage';

const masterFormula: ProductPageContent = {
  path: '/products/master-formula',

  hero: {
    visual: {
      src: '/website/heroes/products-master-formula-hero.webp',
      alt:
        'A master formula for paracetamol tablets in draft, showing its eight-stage sequence ' +
        'and the machine settings and parameters attached to the compression stage, with a ' +
        'button to compare it against the approved version.',
    },
    breadcrumb: [
      { label: 'Products', href: '/products' },
      { label: 'Master Formula', href: '/products/master-formula' },
    ],
    title: 'One approved formula. Every batch built from it.',
    standfirst: 'The definition of how a product is made, held as a controlled record.',
    status: {
      label: 'STATUS',
      detail: 'In build. Shown in the pilot from November.',
    },
  },

  problem: {
    label: 'The problem',
    lines: [
      {
        text: 'If the formula lives in a document and the batch record lives in another, the two drift.',
        size: 'body',
      },
      {
        text: 'Then the batch is made to one version and signed against another.',
        size: 'heading',
      },
    ],
  },

  howItWorks: {
    heading: 'How it works',
    rows: [
      {
        title: 'Stages, materials and parameters.',
        paras: [
          'For each product: the stages in order, the materials each stage uses and in what quantity, and the parameters that apply.',
        ],
      },
      {
        title: 'Machine settings are not product attributes.',
        paras: [
          'A mixer speed is a setting. A target moisture content is a property of the product. They are recorded as different things, because they are treated differently.',
        ],
      },
      {
        title: 'Versioned.',
        paras: [
          'An approved formula cannot be edited. A change creates a new version, and the old one stays on record.',
        ],
      },
      {
        title: 'Approval by the right people.',
        paras: ['Approval is a signed lifecycle step with the roles you define.'],
      },
      {
        title: 'Batches instantiate from it.',
        paras: [
          'A new batch is created from the approved formula. Its stages, materials and tolerances come across. The batch always records which version it was made to.',
        ],
      },
    ],
  },

  related: {
    connectsTo: [
      { label: 'Batch Records', href: '/products/batch-records' },
      { label: 'Materials and Lots', href: '/products/materials-and-lots' },
      {
        //  The parenthetical is part of the link label in the frame. It is the
        //  only place on the site that states this dependency in passing, and
        //  it is load-bearing: it is why the two pages are linked at all.
        label:
          'Licences and Registrations (a product that is not registered cannot have batches released)',
        href: '/products/licences-and-registrations',
      },
    ],
    configure: 'Your own stage sequence. It does not have to match ours.',
    //  No "Not yet" column on this frame — see RelatedContent.notYet.
  },
};

export default masterFormula;
