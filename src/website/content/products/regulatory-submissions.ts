/**
 * /products/regulatory-submissions — WB-P08.
 *
 * Copy transcribed from the frame.
 *
 * THE ONLY PRODUCT PAGE WITH NO PROBLEM BAND. It goes hero → How it works.
 * Checked against the frame: there is no "The problem" child at all, where the
 * other nine have one. Adding one for symmetry would mean inventing copy.
 *
 * It is also the only product page whose status is simply "Built." Every other
 * product frame carries a qualification. That single word is the strongest
 * claim on the site and it is the designer's, not ours — leave it exact.
 */

import type { ProductPageContent } from '../../templates/ProductPage';

const regulatorySubmissions: ProductPageContent = {
  path: '/products/regulatory-submissions',

  hero: {
    visual: {
      src: '/website/heroes/products-regulatory-submissions-hero.webp',
      alt:
        'A NAPAMS registration application whose review is paused by a compliance directive, ' +
        'with the review timeline showing days active and days paused, and the documents ' +
        'submitted so far.',
    },
    breadcrumb: [
      { label: 'Products', href: '/products' },
      { label: 'Regulatory Submissions', href: '/products/regulatory-submissions' },
    ],
    title: 'Submissions, on NAFDAC’s terms.',
    standfirst:
      'Registration is a process with its own sequence, its own documents and its own failure modes.',
    status: {
      label: 'STATUS',
      detail: 'Built.',
    },
  },

  //  No problem band on this frame. See ProductPageContent.problem.

  howItWorks: {
    heading: 'How it works',
    rows: [
      {
        title: 'NAPAMS tracking.',
        paras: [
          'Applications are tracked through the real review sequence: submission, division review, inspection, laboratory testing, committee, approval.',
        ],
      },
      {
        title: 'A directive pauses the clock.',
        paras: [
          'A compliance directive pauses the application. Review resumes from the stage where the query was raised. It does not send you back to Preparation.',
        ],
      },
      {
        title: 'CTD dossiers.',
        paras: [
          'Modules 1 to 5, with a document checklist for each and a completeness score. Administrative documents such as GMP reports, licences and certificates are grouped where they belong.',
        ],
      },
      {
        title: 'Submission gating.',
        paras: [
          'A missing mandatory document stops the submission before it leaves, because an incomplete dossier is usually rejected outright, and rejection means waiting for the next window.',
        ],
      },
      {
        title: 'Post-submission documents.',
        paras: [
          'Documents that can only exist after submission, such as a payment receipt, are grouped separately so the checklist does not read incomplete forever.',
        ],
      },
    ],
  },

  related: {
    connectsTo: [
      { label: 'Licences and Registrations', href: '/products/licences-and-registrations' },
      { label: 'Documents and Training', href: '/products/documents-and-training' },
      { label: 'Audit Trail', href: '/platform/audit-trail' },
    ],
    configure: 'Checklists per dossier type. Who owns each submission.',
    notYet: 'Variations workflows and a regulator access portal are planned, not in this release.',
  },
};

export default regulatorySubmissions;
