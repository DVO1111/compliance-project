/**
 * The eight Resources pages — WB-R01 … WB-R08.
 *
 * Copy transcribed from the frames.
 *
 * Most of this section does not exist yet, and the pages say so in their own
 * words rather than being quietly empty: "We are writing our first pieces.",
 * "We have not run any yet.", "The Help Centre opens with the pilot." Those
 * lines are the content of those pages. Do not replace them with placeholder
 * articles, and do not delete them to make the section look fuller.
 *
 * The listed titles are what is planned. They have no URLs — WB-SEO defines
 * none — so they render as rows rather than links. See ResourceListBand.
 *
 * WB-R07 ended with "[ support email ]" where an address belongs. The design
 * has since filled it in as hello@criateur.com, so that is what it says. It
 * was never guessed from the domain while it was still a placeholder:
 * inventing an address for a real company's contact page would have been
 * worse than showing that one was still to be filled in.
 */

import type { ResourcePageContent } from '../templates/ResourcePage';

const crumb = (label: string, href: string) => [
  { label: 'Resources', href: '/resources' },
  { label, href },
];

export const blog: ResourcePageContent = {
  path: '/resources/blog',
  hero: {
    breadcrumb: crumb('Blog', '/resources/blog'),
    title: 'The blog.',
    standfirst: 'Short, specific pieces on the work of quality and regulatory teams.',
    demo: false,
  },
  blocks: [
    {
      kind: 'prose',
      lines: [
        {
          text: 'We are writing our first pieces. Request a demo, or subscribe and we will send them when they are ready.',
          size: 'body',
        },
      ],
    },
    {
      kind: 'list',
      heading: 'Opening posts',
      items: [
        { title: 'Why a deviation record needs a product impact field' },
        { title: 'The week before an inspection: what teams actually do' },
        { title: 'Renewal preparation starts twelve months out. Here is why.' },
        {
          title:
            'Warn, do not block: why an out-of-specification reading should not stop an operator',
        },
        { title: 'What a batch release decision should show on one screen' },
        { title: 'A signature from an untrained person: a finding waiting to happen' },
        { title: 'How a compliance directive differs from a rejection' },
      ],
    },
  ],
};

export const guides: ResourcePageContent = {
  path: '/resources/guides',
  hero: {
    breadcrumb: crumb('Guides', '/resources/guides'),
    title: 'Guides.',
    standfirst: 'Longer, step-by-step, written to be followed.',
    demo: false,
  },
  blocks: [
    {
      kind: 'list',
      heading: 'Opening guides',
      items: [
        {
          title: 'Preparing for a NAFDAC GMP inspection.',
          description:
            'What to have ready, what an inspector walks, how to organise evidence.',
        },
        {
          title: 'Setting up a deviation process that works.',
          description: 'Classification, impact assessment, root cause, closure.',
        },
        {
          title: 'Running a line clearance properly.',
          description: 'What to check, who signs, what goes wrong.',
        },
        {
          title: 'Building a licence register.',
          description: 'What to record, who owns it, how far ahead to renew.',
        },
        {
          title: 'Writing an SOP training matrix.',
          description: 'Roles, documents and retraining on revision.',
        },
        {
          title: 'Reading a supplier certificate of analysis.',
          description: 'What to check against your specification.',
        },
      ],
    },
  ],
};

export const regulatoryExplainers: ResourcePageContent = {
  path: '/resources/regulatory-explainers',
  hero: {
    breadcrumb: crumb('Regulatory Explainers', '/resources/regulatory-explainers'),
    title: 'The regulators, explained.',
    standfirst: 'What each one asks for, in what order, and where teams get caught.',
    demo: false,
  },
  blocks: [
    {
      kind: 'list',
      heading: 'Opening explainers',
      note: 'Every explainer carries the date it was last checked against the regulator’s published requirements.',
      items: [
        {
          title: 'NAFDAC product registration.',
          description: 'The stages, the documents, the common reasons for delay.',
        },
        {
          title: 'NAPAMS.',
          description: 'How an application moves, and what a compliance directive does to it.',
        },
        {
          title: 'The Common Technical Document.',
          description: 'The five modules and what belongs in each.',
        },
        {
          title: 'SON and MANCAP.',
          description:
            'What the certificate covers, how long it is valid, the inspection rhythm.',
        },
        { title: 'Nigerian Industrial Standards (NIS).', description: 'Where they apply.' },
        {
          title: 'Licence renewals.',
          description: 'Lead times and why twelve months is the safe starting point.',
        },
        {
          title: 'Import permits.',
          description: 'How they sit alongside product registration.',
        },
      ],
    },
  ],
};

export const checklistsAndTemplates: ResourcePageContent = {
  path: '/resources/checklists-and-templates',
  hero: {
    breadcrumb: crumb('Checklists and Templates', '/resources/checklists-and-templates'),
    title: 'Checklists and templates.',
    standfirst: 'Download them. Use them. They do not require Criateur.',
    demo: false,
  },
  blocks: [
    {
      kind: 'list',
      heading: 'Opening documents',
      note: 'Each one is a plain PDF or spreadsheet. Asking for an email address is optional.',
      items: [
        {
          title: 'GMP inspection readiness self-check.',
          description: 'Based on the areas an inspector walks.',
        },
        { title: 'Line clearance checklist.' },
        { title: 'Deviation report template.' },
        { title: 'CAPA plan template.' },
        { title: 'Licence and renewal register.' },
        { title: 'New hire and SOP training matrix.' },
        { title: 'Supplier certificate of analysis review sheet.' },
      ],
    },
  ],
};

export const glossary: ResourcePageContent = {
  path: '/resources/glossary',
  hero: {
    breadcrumb: crumb('Glossary', '/resources/glossary'),
    title: 'Glossary.',
    standfirst: 'The terms of regulated manufacturing in Nigeria, defined precisely.',
    demo: false,
  },
  blocks: [
    {
      kind: 'definitions',
      items: [
        {
          term: 'ALCOA+.',
          definition:
            'The principles for trustworthy records: attributable, legible, contemporaneous, original and accurate, extended to complete, consistent, enduring and available.',
        },
        {
          term: 'Audit trail.',
          definition:
            'A secure, time-stamped record of who did what and when. In Criateur, append-only and hash-chained.',
        },
        {
          term: 'Batch.',
          definition:
            'A defined quantity of product made in one process run, with a single batch number.',
        },
        {
          term: 'Batch manufacturing record (BMR).',
          definition:
            'The record of how one batch was made, stage by stage, with the checks and signatures at each stage.',
        },
        {
          term: 'CAPA.',
          definition:
            'Corrective and preventive action. Corrective action addresses the occurrence. Preventive action prevents recurrence.',
        },
        {
          term: 'Certificate of Analysis (CoA).',
          definition:
            'A document stating the test results of a batch or lot against its specification.',
        },
        {
          term: 'Change control.',
          definition:
            'The formal process of proposing, assessing, approving and verifying a change to a validated or registered process, product or system.',
        },
        {
          term: 'CTD.',
          definition:
            'Common Technical Document. The five-module format for a registration dossier.',
        },
        {
          term: 'Deviation.',
          definition: 'Any departure from an approved procedure, specification or instruction.',
        },
        {
          term: 'Electronic signature.',
          definition:
            'A signature recorded in a system that identifies the signer, states what the signature means and is bound to the record signed.',
        },
        {
          term: 'GMP.',
          definition:
            'Good Manufacturing Practice. The standard for making products consistently and to quality.',
        },
        {
          term: 'Hold or quarantine.',
          definition:
            'The state in which a material or batch cannot be used or released until a decision is made.',
        },
        {
          term: 'Line clearance.',
          definition:
            'The check, before a new batch starts, that the previous product, materials and labels have been removed from the line.',
        },
        {
          term: 'Lot.',
          definition:
            'A defined quantity of a material received or produced together. Criateur gives each received lot an internal number and keeps the supplier’s batch reference.',
        },
        {
          term: 'Lot genealogy.',
          definition:
            'The record of which material lots went into which batches, enabling a trace in either direction.',
        },
        {
          term: 'MANCAP.',
          definition:
            'The Mandatory Conformity Assessment Programme run by the Standards Organisation of Nigeria (SON).',
        },
        {
          term: 'NAFDAC.',
          definition: 'The National Agency for Food and Drug Administration and Control.',
        },
        {
          term: 'NAPAMS.',
          definition: 'NAFDAC’s online system for product registration applications.',
        },
        {
          term: 'NDPA.',
          definition: 'The Nigeria Data Protection Act, which governs personal data.',
        },
        { term: 'NIS.', definition: 'Nigerian Industrial Standards.' },
        {
          term: 'Out of specification (OOS).',
          definition: 'A result that falls outside the limits set for it.',
        },
        { term: 'PCN.', definition: 'The Pharmacists Council of Nigeria.' },
        {
          term: 'Root cause analysis.',
          definition:
            'A structured method, such as five whys or 5W1H, to find why an event happened.',
        },
        { term: 'SON.', definition: 'The Standards Organisation of Nigeria.' },
        { term: 'SOP.', definition: 'Standard operating procedure.' },
        {
          term: 'Yield reconciliation.',
          definition:
            'Comparing the theoretical and actual quantity at a stage, and explaining any difference.',
        },
      ],
    },
  ],
};

export const productUpdates: ResourcePageContent = {
  path: '/resources/product-updates',
  hero: {
    breadcrumb: crumb('Product Updates', '/resources/product-updates'),
    title: 'Product updates.',
    standfirst: 'An honest account of the product, kept up to date.',
    demo: false,
  },
  blocks: [
    {
      kind: 'statusTable',
      note: 'We do not publish a feature list and let you guess what is finished. This page says where each part stands.',
      rows: [
        { name: 'Audit trail', status: 'Built' },
        { name: 'SOP and document control', status: 'Built' },
        { name: 'CAPA', status: 'Built' },
        { name: 'GMP inspection readiness', status: 'Built' },
        { name: 'Risk register', status: 'Built' },
        { name: 'Roles and permissions', status: 'Built' },
        { name: 'Lifecycle engine', status: 'Built' },
        { name: 'Electronic signatures', status: 'Built' },
        { name: 'Record locking', status: 'Built' },
        { name: 'Regulatory submissions', status: 'Built' },
        { name: 'Product registry', status: 'Built' },
        { name: 'Licence vault', status: 'Built' },
        { name: 'SON compliance', status: 'Built' },
        { name: 'Materials and lots', status: 'In build' },
        { name: 'Master formula', status: 'In build' },
        { name: 'Batch records', status: 'In build' },
        { name: 'Lot genealogy', status: 'In build' },
        { name: 'Deviations', status: 'In build' },
        { name: 'Batch release', status: 'In build' },
        { name: 'Certificate of Analysis', status: 'In build' },
        { name: 'Equipment calibration and yield reconciliation', status: 'In build' },
        { name: 'Facility monitoring', status: 'In build' },
        { name: 'Training assignment and signing suspension', status: 'In build' },
        { name: 'Markets on registrations and import permits', status: 'In build' },
        { name: 'Customer field on batch', status: 'In build' },
        { name: 'Recall, pharmacovigilance, supplier qualification', status: 'Planned' },
      ],
      footnotes: [
        'Pilot use of the manufacturing layer begins in November.',
        'Each time a part moves from In build to Built, it is recorded here with the date.',
      ],
    },
  ],
};

export const helpCentre: ResourcePageContent = {
  path: '/resources/help-centre',
  hero: {
    breadcrumb: crumb('Help Centre', '/resources/help-centre'),
    title: 'Help Centre.',
    standfirst: 'For people using Criateur day to day.',
    demo: false,
  },
  blocks: [
    {
      kind: 'list',
      heading: 'Sections',
      items: [
        {
          title: 'Getting started.',
          description: 'Setting up your company, roles and users.',
        },
        {
          title: 'Configuring your process.',
          description: 'Stages, release conditions, templates, training rules.',
        },
        {
          title: 'Running production.',
          description: 'Batch records, line clearance, dispensing, in-process checks.',
        },
        { title: 'Quality events.', description: 'Deviations, CAPA, release.' },
        { title: 'Regulatory.', description: 'Submissions, licences, renewals.' },
        { title: 'Audits and inspections.', description: 'Evidence export, audit sessions.' },
        { title: 'Account and security.', description: 'Sign-in, signatures, permissions.' },
      ],
    },
    {
      kind: 'note',
      label: 'Status.',
      body: 'The Help Centre opens with the pilot. Until then, pilot companies receive documentation directly.',
    },
    {
      //  Was the frame's own placeholder; the design has since filled it in.
      kind: 'note',
      label: 'Need help now?',
      body: 'hello@criateur.com',
    },
  ],
};

export const webinars: ResourcePageContent = {
  path: '/resources/webinars',
  hero: {
    breadcrumb: crumb('Webinars', '/resources/webinars'),
    title: 'Webinars.',
    standfirst: 'We have not run any yet.',
    demo: false,
  },
  blocks: [
    {
      kind: 'prose',
      lines: [
        {
          text: 'When we do, they will be conversations with practitioners about specific problems: preparing for an inspection, running a release decision, keeping a licence register.',
          size: 'body',
        },
        { text: 'Be told when the first one is scheduled', size: 'heading' },
      ],
    },
  ],
};

export const RESOURCE_PAGES: ResourcePageContent[] = [
  blog,
  guides,
  regulatoryExplainers,
  checklistsAndTemplates,
  glossary,
  productUpdates,
  helpCentre,
  webinars,
];
