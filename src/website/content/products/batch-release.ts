/**
 * /products/batch-release — WB-P05.
 *
 * The longest product frame, and the only one whose How-it-works band carries
 * named lists rather than prose: seven conditions that block a release by
 * default and three that warn. They are set as lists in the design because the
 * reader is meant to be able to count them and see that the two sets differ —
 * see HowItWorksList.
 *
 * The problem band is two heading-size lines with no body, which is the third
 * of the four shapes this band takes across the product pages.
 *
 * Every claim here is about enforcement: "The check is on the server. Knowing
 * the address of the page does not help." and "If a deviation is raised after
 * the screen was opened, the release is refused when it is signed." Those are
 * the product's actual refusals. Do not restate them as intentions.
 */

import type { ProductPageContent } from '../../templates/ProductPage';

const batchRelease: ProductPageContent = {
  path: '/products/batch-release',

  hero: {
    visual: {
      src: '/website/heroes/products-batch-release-hero.webp',
      alt:
        'A batch release decision screen listing what blocks release: an open deviation with ' +
        'product quality impact and an unsigned stage, with the QA release signature panel ' +
        'awaiting them.',
    },
    breadcrumb: [
      { label: 'Products', href: '/products' },
      { label: 'Batch Release', href: '/products/batch-release' },
    ],
    title: 'The release decision, with everything in front of the person making it.',
    standfirst: 'No release unless the chain is intact.',
    status: {
      label: 'STATUS',
      detail: 'In build. Shown in the pilot from November.',
    },
  },

  problem: {
    label: 'The problem',
    lines: [
      {
        text: 'Release is the moment of the most risk and the least visible evidence.',
        size: 'heading',
      },
      { text: 'Someone signs, and a lot depends on what they were shown.', size: 'heading' },
    ],
  },

  howItWorks: {
    heading: 'How it works',
    rows: [
      {
        title: 'Conditions evaluated at the point of decision.',
        paras: [
          'Before anyone attempts release, the screen shows every condition that applies.',
        ],
        lists: [
          {
            label: 'Blocks by default',
            tone: 'stop',
            items: [
              'Any failed QC test.',
              'Yield variance not yet investigated.',
              'Line clearance missing.',
              'Any stage unsigned.',
              'Product licence expired.',
              'An open deviation with product quality impact.',
              'An open systemic CAPA affecting the batch.',
            ],
          },
          {
            label: 'Warnings by default',
            items: [
              'An open deviation with no product impact.',
              'An open CAPA that does not affect this batch.',
              'A material lot used in the batch that has an open deviation.',
            ],
          },
        ],
      },
      {
        title: 'You decide which is which.',
        paras: [
          'Each condition can be a block or a warning for your company. A minor deviation with no impact should not stop a release. A systemic CAPA should.',
        ],
      },
      {
        title: 'Warnings need a reason.',
        paras: [
          'Acknowledging a warning requires a written rationale, stored with the release.',
        ],
      },
      {
        title: 'Release authority.',
        paras: [
          'Only the designated QA release role can release. The check is on the server. Knowing the address of the page does not help.',
        ],
      },
      {
        title: 'Checked again at signing.',
        paras: [
          'If a deviation is raised after the screen was opened, the release is refused when it is signed.',
        ],
      },
      {
        title: 'The release record.',
        paras: [
          'Releasing officer, time, decision, warnings acknowledged with reasons, and the state of every linked deviation and CAPA at that moment. The batch then locks.',
        ],
      },
      {
        title: 'Rejection is a sequence.',
        paras: [
          'Rejecting creates the linked deviation and the linked CAPA, records a disposition (rework, reprocess, retest or destruction), and moves the batch to a quarantined, rejected state. The reason cannot be edited afterwards. Rework creates a new batch linked to the original.',
        ],
      },
    ],
  },

  related: {
    connectsTo: [
      { label: 'Deviations and CAPA', href: '/products/deviations-and-capa' },
      { label: 'Batch Records', href: '/products/batch-records' },
      { label: 'Licences and Registrations', href: '/products/licences-and-registrations' },
      { label: 'Certificate of Analysis', href: '/products/certificate-of-analysis' },
      { label: 'Electronic Signatures', href: '/platform/electronic-signatures' },
    ],
    configure: 'Every condition: block or warning. Who holds release authority.',
  },
};

export default batchRelease;
