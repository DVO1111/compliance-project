/**
 * The eight Solutions pages — WB-S01 … WB-S08.
 *
 * Copy transcribed from the frames. These pages are written as before/after
 * arguments, so the situation lines matter as much as the change lines: they
 * name the failure the product is claiming to prevent, and softening one
 * weakens the claim beside it.
 *
 * Line sizes in the "What you can show" band were measured per page, not
 * assumed — the design mixes heading-size and body-size statements there as
 * freely as it does on the product pages.
 *
 * WB-S07 is the one that does not say "What you can show". It says "Be clear
 * about what this is" and then limits its own claim: customer separation is a
 * field and a filter, not access control. That paragraph is the most
 * important on the page and the easiest to lose.
 */

import type { SolutionPageContent } from '../templates/SolutionPage';

const crumb = (label: string, href: string) => [
  { label: 'Solutions', href: '/solutions' },
  { label, href },
];

const SITUATION = '[ THE SITUATION ]';
const CHANGES = '[ WHAT CHANGES ]';

export const inspectionReadiness: SolutionPageContent = {
  path: '/solutions/inspection-readiness',
  hero: {
    breadcrumb: crumb('Inspection Readiness', '/solutions/inspection-readiness'),
    title: 'Be ready before NAFDAC schedules the visit.',
    standfirst: 'Not the week before. All year.',
    visual: {
      src: '/website/heroes/solutions-inspection-readiness-hero.webp',
      alt:
        'An inspection readiness scorecard for the Ikeja plant’s NAFDAC GMP areas: documentation and training ready, calibration in progress and suppliers showing a gap, with a licence renewal timeline beneath it.',
    },
  },
  situation: {
    label: SITUATION,
    lines: [
      'Inspections are announced late, and sometimes not at all.',
      'The records exist. Finding them is the problem.',
      'Readiness depends on one person who knows where everything is.',
    ],
  },
  changes: {
    label: CHANGES,
    lines: [
      'Readiness becomes a score you can see, with the gaps named and owned.',
      'The inspection pack is assembled from the live record, not collected.',
    ],
  },
  main: {
    heading: 'How it works',
    points: [
      'A structured assessment across the areas an inspector walks: site and facility, personnel and training, production, the quality control laboratory, sanitation, documentation, warehouse and materials, water and utilities. 54 items. Evidence attached to each.',
      'Gaps flagged and scored. Critical gaps, such as an expired manufacturing licence, escalate to the risk register.',
      'An audit session assembles the relevant records into one sealed package.',
    ],
  },
  show: {
    label: 'What you can show',
    lines: [
      {
        text: '“Show me the batch record.” “Who released this?” “What happened after the deviation?”',
        size: 'body',
      },
      {
        text: 'Each answered from the system, with the audit trail behind it.',
        size: 'heading',
      },
    ],
  },
  poweredBy: {
    label: 'Powered by',
    links: [
      { label: 'Evidence Export', href: '/platform/evidence-export' },
      { label: 'Audit Trail', href: '/platform/audit-trail' },
      { label: 'Licences and Registrations', href: '/products/licences-and-registrations' },
      { label: 'Documents and Training', href: '/products/documents-and-training' },
    ],
    status: { text: 'GMP inspection readiness and the risk register are built.' },
  },
};

export const batchReleaseControl: SolutionPageContent = {
  path: '/solutions/batch-release-control',
  hero: {
    visual: {
      src: '/website/heroes/solutions-batch-release-control-hero.webp',
      alt:
        'A batch release decision with no blocks but two warnings that each need a written ' +
        'rationale, shown beside the release signature panel and the deviations linked at that ' +
        'moment.',
    },
    breadcrumb: crumb('Batch Release Control', '/solutions/batch-release-control'),
    title: 'Release with everything in front of you.',
    standfirst: 'The decision, and the evidence for it, on one screen.',
  },
  situation: {
    label: SITUATION,
    lines: [
      'The person who signs release carries the risk.',
      'What they see depends on who remembered to tell them.',
    ],
  },
  changes: {
    label: CHANGES,
    lines: [
      'Every block and warning is shown before the decision. Nothing is discovered by failing.',
      'Release authority belongs to a role, not to whoever has the link.',
    ],
  },
  main: {
    heading: 'How it works',
    points: [
      'Failed tests, uninvestigated yield variance, missing clearance, unsigned stages, an expired licence and open deviations with product impact block release.',
      'Lesser conditions warn, and acknowledging one needs a written reason.',
      'The conditions are checked again at the moment of signing.',
      'Rejection starts a sequence: a deviation, a CAPA, a disposition. Not a status change.',
    ],
  },
  show: {
    label: 'What you can show',
    lines: [
      {
        text: 'The release record: who, when, what warnings were acknowledged and why, and the state of every linked deviation and CAPA at that moment.',
        size: 'body',
      },
    ],
  },
  poweredBy: {
    label: 'Powered by',
    links: [
      { label: 'Batch Release', href: '/products/batch-release' },
      { label: 'Deviations and CAPA', href: '/products/deviations-and-capa' },
      { label: 'Electronic Signatures', href: '/platform/electronic-signatures' },
      { label: 'Lifecycle Engine', href: '/platform/lifecycle-engine' },
    ],
  },
};

export const endToEndTraceability: SolutionPageContent = {
  path: '/solutions/end-to-end-traceability',
  hero: {
    visual: {
      src: '/website/heroes/solutions-end-to-end-traceability-hero.webp',
      alt:
        'A backward genealogy trace from a rejected batch, listing every material lot used with ' +
        'its supplier, quantity and state, several of them flagged.',
    },
    breadcrumb: crumb('End-to-End Traceability', '/solutions/end-to-end-traceability'),
    title: 'One question. One chain.',
    standfirst: 'Which batches contained this lot? Which lots are in this batch?',
  },
  situation: {
    label: SITUATION,
    lines: [
      'A supplier issues a notice about a lot.',
      'Or a complaint arrives about a batch.',
      'The answer is in three places, and one of them is a paper file.',
    ],
  },
  changes: {
    label: CHANGES,
    lines: [
      'Material lots are linked to batches when they are dispensed, automatically. Trace in either direction becomes a query, not a project.',
    ],
  },
  main: {
    heading: 'How it works',
    points: [
      'Receipt creates a lot. Quarantine holds it. Testing releases it. Dispensing links it to a batch. The batch moves through its stages. A certificate is issued from its results.',
      'Forward trace: lot to batches. Backward trace: batch to lots, suppliers, equipment and operators.',
      'Rejected and quarantined lots appear with their state.',
    ],
  },
  show: {
    label: 'What you can show',
    lines: [
      {
        text: 'A trace result as a sealed export, with the audit trail verified.',
        size: 'heading',
      },
    ],
  },
  poweredBy: {
    label: 'Powered by',
    links: [
      { label: 'Lot Genealogy', href: '/platform/lot-genealogy' },
      { label: 'Materials and Lots', href: '/products/materials-and-lots' },
      { label: 'Batch Records', href: '/products/batch-records' },
      { label: 'Evidence Export', href: '/platform/evidence-export' },
    ],
    status: {
      label: '[ NOT YET ]',
      text: 'The forward trace ends at the batch. Distribution tracing is planned.',
    },
  },
};

export const deviationToCapa: SolutionPageContent = {
  path: '/solutions/deviation-to-capa',
  hero: {
    visual: {
      src: '/website/heroes/solutions-deviation-to-capa-hero.webp',
      alt:
        'A five whys root cause analysis on a deviation about a weight check out of ' +
        'specification, with each answer recorded and a determined root cause categorised as a ' +
        'method failure.',
    },
    breadcrumb: crumb('Deviation to CAPA', '/solutions/deviation-to-capa'),
    title: 'Nothing closes because someone clicked a button.',
    standfirst: 'From the event on the floor to the decision in the boardroom.',
  },
  situation: {
    label: SITUATION,
    lines: [
      'Deviations are raised in one place and CAPAs in another.',
      'Root cause is a text field.',
      'Closure is a signature, with nothing to say it was earned.',
    ],
  },
  changes: {
    label: CHANGES,
    lines: [
      'A deviation carries its context and its severity. Its product impact decides whether it blocks release. A person decides whether a CAPA is needed.',
    ],
  },
  main: {
    heading: 'How it works',
    points: [
      'Raise from a batch, lot, equipment item or QC result. Classify. Assess impact. Record the root cause in a structured form. Raise a CAPA with actions, owners and dates. Close with QA approval and signature.',
      'An out-of-specification reading warns the operator and does not raise a deviation by itself. A supervisor decides.',
    ],
  },
  show: {
    label: 'What you can show',
    lines: [
      {
        text: 'The chain from event to investigation to action to closure, with every person and every date.',
        size: 'body',
      },
    ],
  },
  poweredBy: {
    label: 'Powered by',
    links: [
      { label: 'Deviations and CAPA', href: '/products/deviations-and-capa' },
      { label: 'Batch Release', href: '/products/batch-release' },
      { label: 'Audit Trail', href: '/platform/audit-trail' },
      { label: 'Electronic Signatures', href: '/platform/electronic-signatures' },
    ],
    status: {
      label: '[ NOT YET ]',
      text: 'Scheduled effectiveness checks and recurrence escalation are planned.',
    },
  },
};

export const licenceAndRegistrationTracking: SolutionPageContent = {
  path: '/solutions/licence-and-registration-tracking',
  hero: {
    visual: {
      src: '/website/heroes/solutions-licence-and-registration-tracking-hero.webp',
      alt:
        'A licences and permits register showing expiry and renewal state: one expired and ' +
        'blocking goods, three escalated, and renewal tasks counted against each.',
    },
    breadcrumb: crumb(
      'Licence and Registration Tracking',
      '/solutions/licence-and-registration-tracking',
    ),
    title: 'By ninety days, you are already late.',
    standfirst: 'Renewal preparation begins twelve months out.',
  },
  situation: {
    label: SITUATION,
    lines: [
      'Licences are tracked in a spreadsheet.',
      'The person who owns it moves on.',
      'An expiry is noticed when a consignment is held.',
    ],
  },
  changes: {
    label: CHANGES,
    lines: [
      'Every licence, registration, certificate and permit sits in one register with an owner, an expiry and a renewal lead time.',
      'An expired licence blocks release for that product, so it cannot be missed quietly.',
    ],
  },
  main: {
    heading: 'How it works',
    points: [
      'Alerts at twelve, six and three months. An approval cascade for renewals. NAFDAC and SON tracked on their own rhythms. Each registration records its market. Import permits sit in the same vault.',
    ],
  },
  show: {
    label: 'What you can show',
    lines: [
      { text: 'Every obligation, who owns it, and what it is waiting on.', size: 'heading' },
    ],
  },
  poweredBy: {
    label: 'Powered by',
    links: [
      { label: 'Licences and Registrations', href: '/products/licences-and-registrations' },
      { label: 'Regulatory Submissions', href: '/products/regulatory-submissions' },
      { label: 'Batch Release', href: '/products/batch-release' },
    ],
  },
};

export const trainingCompliance: SolutionPageContent = {
  path: '/solutions/training-compliance',
  hero: {
    visual: {
      src: '/website/heroes/solutions-training-compliance-hero.webp',
      alt:
        'A training report by department: eleven of fourteen people fully current, three with ' +
        'signing suspended, and two whose blocking certificates have expired, each person ' +
        'listed against each document.',
    },
    breadcrumb: crumb('Training Compliance', '/solutions/training-compliance'),
    title: 'A signature from an untrained person is a finding.',
    standfirst: 'So the system refuses it.',
  },
  situation: {
    label: SITUATION,
    lines: [
      'A new SOP version is published.',
      'Nobody is sure who has read it.',
      'The batch record shows a signature from someone who has not.',
    ],
  },
  changes: {
    label: CHANGES,
    lines: [
      'Publishing a version assigns training. Until it is complete, authority to sign steps governed by that document is suspended.',
    ],
  },
  main: {
    heading: 'How it works',
    points: [
      'Training assigned by role when a version is published. Completion needs acknowledgement and a signature. Signing is refused on every path while training is outstanding. Personnel certificates, such as medical fitness, run on their own renewal cycle and can block production-area steps when they expire.',
    ],
  },
  show: {
    label: 'What you can show',
    lines: [
      { text: 'Training status per user, per document and per department.', size: 'heading' },
    ],
  },
  poweredBy: {
    label: 'Powered by',
    links: [
      { label: 'Documents and Training', href: '/products/documents-and-training' },
      { label: 'Roles and Permissions', href: '/platform/roles-and-permissions' },
      { label: 'Electronic Signatures', href: '/platform/electronic-signatures' },
    ],
  },
};

export const contractManufacturing: SolutionPageContent = {
  path: '/solutions/contract-manufacturing',
  hero: {
    visual: {
      src: '/website/heroes/solutions-contract-manufacturing-hero.webp',
      alt:
        'A batch records list filtered by customer, showing which batches are own products and ' +
        'which were made for named customers, with their current stage and status.',
    },
    breadcrumb: crumb('Contract Manufacturing', '/solutions/contract-manufacturing'),
    title: 'Production for others. Accountability to all of them.',
    standfirst: 'The compliance obligation is shared. The records must be clear.',
  },
  situation: {
    label: SITUATION,
    lines: [
      'You manufacture for several customers, or someone manufactures for you.',
      'Records are mixed. Questions are slow.',
    ],
  },
  changes: {
    label: CHANGES,
    lines: [
      'Products record whether they are contract manufactured and by whom. Every batch records its customer. Lists and traces filter by customer.',
    ],
  },
  main: {
    heading: 'How it works',
    points: [
      'A customer field on each batch. Batch lists, traces and evidence exports can be filtered to one customer. Line clearance and changeover verification protect one customer’s product from another’s.',
    ],
  },
  show: {
    //  The one page that limits its own claim instead of making one.
    label: 'Be clear about what this is',
    lines: [
      {
        text: 'Customer separation is a field and a filter. It is not a separate system for each customer, and it does not restrict one user’s access to another customer’s records. If you need access separated by customer, tell us during the demo.',
        size: 'body',
      },
    ],
  },
  poweredBy: {
    label: 'Powered by',
    links: [
      { label: 'Batch Records', href: '/products/batch-records' },
      { label: 'Lot Genealogy', href: '/platform/lot-genealogy' },
      { label: 'Licences and Registrations', href: '/products/licences-and-registrations' },
    ],
  },
};

export const calibrationAndCleaningControl: SolutionPageContent = {
  path: '/solutions/calibration-and-cleaning-control',
  hero: {
    visual: {
      src: '/website/heroes/solutions-calibration-and-cleaning-control-hero.webp',
      alt:
        'A dispensing screen refusing a signature because the balance’s calibration expired, ' +
        'showing the reading that cannot be saved and offering to switch to another balance or ' +
        'notify the equipment owner.',
    },
    breadcrumb: crumb(
      'Calibration and Cleaning Control',
      '/solutions/calibration-and-cleaning-control',
    ),
    title:
      'Lapsed calibration and improper clearance are the two things software can prevent.',
    standfirst: 'So the software prevents them.',
  },
  situation: {
    label: SITUATION,
    lines: [
      'A balance goes out of calibration over a weekend.',
      'A line is cleared by one person, from memory.',
      'Neither is discovered until an inspector asks.',
    ],
  },
  changes: {
    label: CHANGES,
    lines: [
      'An instrument with an expired calibration blocks sign-off on any step that records its use, starting with the dispensing balance.',
      'A line cannot be dispensed into until clearance has two signatures. A changeover needs a verification result first.',
    ],
  },
  main: {
    heading: 'How it works',
    points: [
      'Instruments registered with calibration due dates and certificates. Approaching expiry alerts the owner. Line clearance is a checklist with two signatures. Cleaning records capture the method, chemicals and contact time, and link to later environmental results.',
    ],
  },
  show: {
    label: 'What you can show',
    lines: [
      {
        text: 'Every instrument’s status and every clearance, with signatures and times.',
        size: 'body',
      },
    ],
  },
  poweredBy: {
    label: 'Powered by',
    links: [
      { label: 'Batch Records', href: '/products/batch-records' },
      { label: 'Facility Monitoring', href: '/products/facility-monitoring' },
      { label: 'Electronic Signatures', href: '/platform/electronic-signatures' },
    ],
  },
};

export const SOLUTION_PAGES: SolutionPageContent[] = [
  inspectionReadiness,
  batchReleaseControl,
  endToEndTraceability,
  deviationToCapa,
  licenceAndRegistrationTracking,
  trainingCompliance,
  contractManufacturing,
  calibrationAndCleaningControl,
];
