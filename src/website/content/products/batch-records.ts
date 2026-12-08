/**
 * /products/batch-records — WB-P01.
 *
 * Every string here is the designer's copy, transcribed from the frame, not
 * rewritten. Two reasons that matters more than usual on this page:
 *
 *  1. The copy makes precise claims about enforcement — "They cannot be the
 *     same user. The system refuses it." — which are statements about how the
 *     product behaves. Softening or tightening one in passing turns a
 *     marketing page into a wrong one.
 *
 *  2. The hero carries a status note and the Related band carries a "Not yet".
 *     Both say what is NOT built. They are the company's stated principle
 *     applied to its own website, and they are the first things that would be
 *     quietly dropped by someone tidying up. Don't.
 *
 * The H1 matches WB-SEO's entry for this URL exactly; the page map gives every
 * page one H1 and this is it.
 */

import type { ProductPageContent } from '../../templates/ProductPage';

const batchRecords: ProductPageContent = {
  path: '/products/batch-records',

  hero: {
    breadcrumb: [
      { label: 'Products', href: '/products' },
      { label: 'Batch Records', href: '/products/batch-records' },
    ],
    title: 'Batch records that follow your process, not a template.',
    standfirst: 'Operators record at the workstation, as the work happens.',
    status: {
      label: 'STATUS',
      detail: 'In build. Shown in the pilot from November.',
    },
    visual: {
      src: '/website/heroes/products-batch-records-hero.webp',
      alt:
        'A batch record open on a tablet at the wet granulation stage, with in-process readings being entered against their limits.',
    },
  },

  problem: {
    label: 'The problem',
    //  Heading, heading, body — P01 is one of the two frames that lead with
    //  the assertion. See StatementLine for the four shapes this band takes.
    lines: [
      { text: 'Production does not happen in one step.', size: 'heading' },
      { text: 'Neither should the record.', size: 'heading' },
      {
        text: 'When a batch record is filled in from notes at the end of a shift, it records what people remember. An inspector reads it as what happened.',
        size: 'body',
      },
    ],
  },

  howItWorks: {
    heading: 'How it works',
    rows: [
      {
        title: 'Stages in your sequence.',
        paras: [
          'Each product has the stages you define. Dispensing, granulation, drying, blending, compression, packing, or whatever your process is.',
          'A stage cannot begin until the one before it is signed off.',
        ],
      },
      {
        title: 'Two signatures, two people.',
        paras: [
          'Stage sign-off needs a performer and a verifier. They cannot be the same user. The system refuses it.',
        ],
      },
      {
        title: 'Line clearance before dispensing.',
        paras: [
          'Confirm the previous product, its materials and its labels are gone. Two signatures. Dispensing is blocked until it is complete.',
          'Where the line is changing between products, a changeover verification result is required before clearance can finish.',
        ],
      },
      {
        title: 'Dispensing that creates the trace.',
        paras: [
          'Every material lot dispensed into the batch is recorded against it, with the quantity, the balance used and the person. This is what makes genealogy possible.',
          'A quantity outside the formula tolerance is flagged and needs an authorisation with a reason.',
        ],
      },
      {
        title: 'In-process control.',
        paras: [
          'Sampling prompts when a check is due. Readings recorded against limits. Weight variation handled by zone, with the action each zone requires.',
          'An out-of-specification reading is flagged immediately. It does not block the operator, who may be about to correct a mis-entry. If the result is genuine, a supervisor decides whether to stop and raise a deviation.',
        ],
      },
      {
        title: 'Yield reconciliation.',
        paras: [
          'Theoretical against actual at each stage. A variance beyond your threshold blocks the stage until it is investigated.',
        ],
      },
      {
        title: 'Corrections.',
        paras: [
          'A correction to an earlier entry is allowed, with both values and the reason on record. Nothing is overwritten.',
        ],
      },
      {
        title: 'Locked on closure.',
        paras: ['A closed batch record cannot be edited.'],
      },
    ],
  },

  related: {
    connectsTo: [
      { label: 'Master Formula', href: '/products/master-formula' },
      { label: 'Materials and Lots', href: '/products/materials-and-lots' },
      { label: 'Deviations and CAPA', href: '/products/deviations-and-capa' },
      { label: 'Batch Release', href: '/products/batch-release' },
      { label: 'Lot Genealogy', href: '/platform/lot-genealogy' },
      { label: 'Facility Monitoring', href: '/products/facility-monitoring' },
    ],
    configure:
      'Stage sequence per product. Sampling plans. Yield thresholds. Which steps need a second signature.',
    notYet:
      'Mobile and offline use are not part of this release. Operators work on a tablet or workstation with a connection.',
  },
};

export default batchRecords;
