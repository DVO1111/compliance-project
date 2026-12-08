/**
 * /products/documents-and-training — WB-P07.
 *
 * Copy transcribed from the frame.
 *
 * THE PROBLEM BAND HAS NO LARGE TYPE. Both of its lines are body size — the
 * only product page set that way, confirmed against a render of the frame.
 * Promoting the first line to a heading would make this page look like the
 * others and would be wrong.
 *
 * The status note distinguishes what is built from what is in build, as P04's
 * does. It is the true state of the module, not the common wording.
 */

import type { ProductPageContent } from '../../templates/ProductPage';

const documentsAndTraining: ProductPageContent = {
  path: '/products/documents-and-training',

  hero: {
    visual: {
      src: '/website/heroes/products-documents-and-training-hero.webp',
      alt:
        'A personal training page: three documents to acknowledge, one overdue, and three steps ' +
        'the user cannot sign until they do, each naming the SOP version that suspended them.',
    },
    breadcrumb: [
      { label: 'Products', href: '/products' },
      { label: 'Documents and Training', href: '/products/documents-and-training' },
    ],
    title: 'An SOP that nobody has read is not a control.',
    standfirst: 'Publish a new version, and the people who need it are assigned it.',
    status: {
      label: 'STATUS',
      detail:
        'SOP and document control are built. Training assignment and signing suspension are in build.',
    },
  },

  problem: {
    label: 'The problem',
    lines: [
      {
        text: 'An inspector will cross-reference signatures on a batch record against training records.',
        size: 'body',
      },
      {
        text: 'A signature from someone who has not been trained on the current version is a finding.',
        size: 'body',
      },
    ],
  },

  howItWorks: {
    heading: 'How it works',
    rows: [
      {
        title: 'Versioned SOPs.',
        paras: ['Each version is recorded. Publishing a new version supersedes the old.'],
      },
      {
        title: 'Acknowledgement per person.',
        paras: ['Every user acknowledges each version they are required to read.'],
      },
      {
        title: 'Training assigned automatically.',
        paras: [
          'Publishing a new version assigns training to every user whose role requires it.',
        ],
      },
      {
        title: 'Signing authority is tied to training.',
        paras: [
          'Until a user completes retraining, their authority to sign steps governed by that document is suspended. The system refuses the signature. The check is on the server, on every signing path.',
        ],
      },
      {
        title: 'Personnel certificates.',
        paras: [
          'Medical fitness, food handler and other certificates are tracked with their own renewal cycle. An expired certificate that is marked as blocking stops the user completing production-area steps.',
        ],
      },
      {
        title: 'Reports for inspection.',
        paras: ['Training status per user, per document and per department.'],
      },
    ],
  },

  related: {
    connectsTo: [
      { label: 'Batch Records', href: '/products/batch-records' },
      { label: 'Batch Release', href: '/products/batch-release' },
      { label: 'Electronic Signatures', href: '/platform/electronic-signatures' },
      { label: 'Roles and Permissions', href: '/platform/roles-and-permissions' },
    ],
    configure:
      'Which roles must train on which documents. Which certificates block production access.',
  },
};

export default documentsAndTraining;
