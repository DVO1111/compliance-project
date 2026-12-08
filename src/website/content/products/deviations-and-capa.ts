/**
 * /products/deviations-and-capa — WB-P04.
 *
 * Copy transcribed from the frame.
 *
 * THE STATUS NOTE ON THIS PAGE IS NOT THE STANDARD ONE. Most product frames
 * read "In build. Shown in the pilot from November."; this one distinguishes
 * CAPA (built) from Deviation (in build), because that is the true state. It
 * is the honest-state principle at the level of a single module, and it is
 * exactly the kind of line that gets "tidied" into the common wording. Don't.
 */

import type { ProductPageContent } from '../../templates/ProductPage';

const deviationsAndCapa: ProductPageContent = {
  path: '/products/deviations-and-capa',

  hero: {
    visual: {
      src: '/website/heroes/products-deviations-and-capa-hero.webp',
      alt:
        'A batch record with release blocked by one open deviation — a weight check out of ' +
        'specification on press RP-01 — shown beside the signed stages and the deviation that ' +
        'caused it.',
    },
    breadcrumb: [
      { label: 'Products', href: '/products' },
      { label: 'Deviations and CAPA', href: '/products/deviations-and-capa' },
    ],
    title: 'A deviation should lead somewhere.',
    standfirst:
      'A record with a severity, a root cause and a decision. Not a form that gets filled in on the last day.',
    status: {
      label: 'STATUS',
      detail: 'CAPA is built. Deviation is in build and shown in the pilot from November.',
    },
  },

  problem: {
    label: 'The problem',
    lines: [
      {
        text: 'Most systems record deviations, CAPAs and changes separately and hope someone joins them up.',
        size: 'body',
      },
      { text: 'Then an inspector asks what happened after the deviation.', size: 'heading' },
    ],
  },

  howItWorks: {
    heading: 'How it works',
    rows: [
      {
        title: 'Raised from where it happens.',
        paras: [
          'Any user can raise a deviation against a batch, a material lot, equipment, a QC result, a process or a facility. The context comes with it.',
        ],
      },
      {
        title: 'Classified.',
        paras: [
          'Critical, major or minor. Immediate action and containment recorded. An owner and a due date for the investigation.',
        ],
      },
      {
        title: 'Product quality impact.',
        paras: [
          'Yes, no or undetermined. This is the field that decides whether the deviation blocks batch release. Until it is assessed, an undetermined impact is treated as blocking.',
        ],
      },
      {
        title: 'Structured root cause.',
        paras: ['Five whys, or 5W1H. A determined root cause and a category. Not a text box.'],
      },
      {
        title: 'CAPA is a decision.',
        paras: [
          'A CAPA is raised by a person, from the deviation, with the details already filled in. It does not appear automatically every time something fails, because observing a problem is not the same as deciding to act on it.',
          'The one exception is rejection of a batch, where a CAPA is created automatically and linked to the deviation and the batch.',
        ],
      },
      {
        title: 'Out-of-specification readings.',
        paras: [
          'A reading out of limits is flagged. It does not raise a deviation on its own. A supervisor raises one from the flagged reading in a single action, with the batch, stage, reading and limit already in it.',
        ],
      },
      {
        title: 'Closure with QA approval.',
        paras: [
          'Closing needs the QA role and an electronic signature. A closed deviation is locked.',
        ],
      },
    ],
  },

  related: {
    connectsTo: [
      { label: 'Batch Records', href: '/products/batch-records' },
      { label: 'Materials and Lots', href: '/products/materials-and-lots' },
      { label: 'Batch Release', href: '/products/batch-release' },
      { label: 'Facility Monitoring', href: '/products/facility-monitoring' },
      { label: 'Audit Trail', href: '/platform/audit-trail' },
    ],
    configure: 'Severity definitions. Who can close. Due dates.',
    notYet:
      'Scheduled effectiveness checks and recurrence escalation are planned. CAPA records, owners, actions and closure are built.',
  },
};

export default deviationsAndCapa;
