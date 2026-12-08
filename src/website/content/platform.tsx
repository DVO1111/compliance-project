/**
 * The nine Platform pages — WB-L01 … WB-L09.
 *
 * Copy transcribed from the frames. These pages make the strongest claims on
 * the site, because they are about enforcement rather than features: "The
 * engine enforces it. The screen does not decide.", "A direct call to the
 * system is refused in the same way as a click.", "We attempt to bypass them
 * ourselves before anyone else does." Every one of those is a factual claim
 * about how the system behaves. Do not soften them and do not strengthen
 * them.
 *
 * The status notes are per page and several are qualified ("The links are in
 * build…", "Built for the lifecycle engine and roles. Extended across the
 * manufacturing products as they enter the pilot."). Those qualifications are
 * the point of having a status note at all.
 *
 * WB-L09 also carries a diagram in its hero — two companies, the second
 * marked "Acting as the attacker" — which is not built here, in common with
 * the other hero visuals.
 */

import TenantIsolationVisual from '../visuals/TenantIsolationVisual';
import type { PlatformPageContent } from '../templates/PlatformPage';

const crumb = (label: string, href: string) => [
  { label: 'Platform', href: '/platform' },
  { label, href },
];

export const lifecycleEngine: PlatformPageContent = {
  path: '/platform/lifecycle-engine',
  hero: {
    visual: {
      src: '/website/heroes/platform-lifecycle-engine-hero.webp',
      alt:
        'An approval rules screen: each step of the process in a row, naming who can sign it, ' +
        'whether a second person must verify, and whether a password is required.',
    },
    breadcrumb: crumb('Lifecycle Engine', '/platform/lifecycle-engine'),
    title: 'Your process, held as data.',
    standfirst: 'Every record moves through states you define.',
    status: { label: 'STATUS', detail: 'Built.' },
  },
  problem: {
    label: 'The problem',
    lines: [
      {
        text: 'In most systems, a status is a word in a code file. Changing your process means changing the software.',
        size: 'body',
      },
      {
        text: 'That is why two manufacturers making the same product end up forced into the same workflow.',
        size: 'heading',
      },
    ],
  },
  main: {
    heading: 'How it works',
    rows: [
      {
        title: 'States and transitions are configuration.',
        paras: [
          'A record has states. Transitions between them are defined as data: who may move it, what must be true, what happens on entry.',
        ],
      },
      {
        title: 'Role gating on every transition.',
        paras: [
          'Release, approval, closure: each transition names the roles allowed to perform it. The engine enforces it. The screen does not decide.',
        ],
      },
      {
        title: 'Signatures at the moment they matter.',
        paras: ['A transition can require an electronic signature before it completes.'],
      },
      {
        title: 'Locking by state.',
        paras: ['A state can lock the record. An approved record is immutable from that point.'],
      },
      {
        title: 'Entry actions.',
        paras: [
          'Entering a state can trigger something: a notification, a task, a training assignment.',
        ],
      },
    ],
  },
  after: [
    {
      kind: 'statement',
      label: 'Why it matters',
      lines: [
        {
          text: 'This one engine is what makes signatures, locking and training triggers work the same way across every product.',
          size: 'heading',
        },
      ],
    },
  ],
};

export const electronicSignatures: PlatformPageContent = {
  path: '/platform/electronic-signatures',
  hero: {
    visual: {
      src: '/website/heroes/platform-electronic-signatures-hero.webp',
      alt:
        'An electronic signature dialog for a change control, stating what is being signed, its ' +
        'version and content fingerprint, and the meaning of the signature in the signer’s own ' +
        'words.',
    },
    breadcrumb: crumb('Electronic Signatures', '/platform/electronic-signatures'),
    title: 'A signature should mean something.',
    standfirst: 'Who signed. What it meant. What they were looking at.',
    status: { label: 'STATUS', detail: 'Built.' },
  },
  main: {
    heading: 'How it works',
    rows: [
      {
        title: 'Re-authentication.',
        paras: [
          'Signing asks the user to confirm their identity again. A session left open on a shared tablet is not a signature.',
        ],
      },
      {
        title: 'A declared meaning.',
        paras: [
          'Each signature states what it means: authored, reviewed, verified, approved, released. The same person can hold different meanings on different steps.',
        ],
      },
      {
        title: 'Bound to the content.',
        paras: [
          'The signature is tied to a cryptographic hash of the record as it was when signed. Change the record afterwards and the mismatch is detectable.',
        ],
      },
      {
        title: 'Two different people.',
        paras: ['Where a step needs two signatures, the system requires two different users.'],
      },
      { title: 'In the trail.', paras: ['Every signature is written to the audit trail.'] },
    ],
  },
  after: [
    {
      kind: 'usedBy',
      label: 'Used by',
      links: [
        { label: 'Batch Records', href: '/products/batch-records' },
        { label: 'Batch Release', href: '/products/batch-release' },
        { label: 'Certificate of Analysis', href: '/products/certificate-of-analysis' },
        { label: 'Deviations and CAPA', href: '/products/deviations-and-capa' },
        { label: 'Documents and Training', href: '/products/documents-and-training' },
      ],
    },
  ],
};

export const auditTrail: PlatformPageContent = {
  path: '/platform/audit-trail',
  hero: {
    breadcrumb: crumb('Audit Trail', '/platform/audit-trail'),
    title: 'A record of everything, that can prove it was not changed.',
    standfirst: 'Every state-changing action. In sequence. Tamper-evident.',
    status: { label: 'STATUS', detail: 'Built.' },
    visual: {
      src: '/website/heroes/platform-audit-trail-hero.webp',
      alt:
        'An audit trail for a paracetamol batch: the record created by a production supervisor, line clearance passed with two signatures, an approved electronic signature marked valid, and release to finished goods.',
    },
  },
  main: {
    heading: 'How it works',
    rows: [
      {
        title: 'Every action recorded.',
        paras: ['The person, the time, what changed, and from what to what.'],
      },
      { title: 'Append-only.', paras: ['Entries cannot be edited or deleted once written.'] },
      {
        title: 'Hash-chained.',
        paras: [
          'Each entry carries a hash of the one before it. Altering an old entry breaks every entry after it.',
        ],
      },
      {
        title: 'Verifiable on demand.',
        paras: [
          'Run a verification at any time. It confirms the chain is intact, or tells you exactly where it is not.',
        ],
      },
      {
        title: 'Read by humans.',
        paras: [
          'Filter by user, record, date or action. Follow a batch, a deviation or a licence from its first event to its last.',
        ],
      },
    ],
  },
  after: [
    {
      kind: 'statement',
      label: 'The question it answers',
      lines: [
        {
          text: '“Who changed this, and when?” Answered from the system, not from memory.',
          size: 'body',
        },
      ],
    },
  ],
};

export const lotGenealogy: PlatformPageContent = {
  path: '/platform/lot-genealogy',
  hero: {
    visual: {
      src: '/website/heroes/platform-lot-genealogy-hero.webp',
      alt:
        'A forward genealogy trace from one material lot, listing every batch it was dispensed ' +
        'into with the quantity, date and state of each, two of them flagged as blocked.',
    },
    breadcrumb: crumb('Lot Genealogy', '/platform/lot-genealogy'),
    title: 'Trace anything, either direction.',
    standfirst:
      'From a supplier lot to every batch it entered. From a batch to every lot, supplier, machine and operator.',
    status: {
      label: 'STATUS',
      detail:
        'The links are in build. Dispensing writes them, and the trace queries run over them. Shown in the pilot from November.',
    },
  },
  problem: {
    label: 'The problem',
    lines: [
      { text: 'A trace is only as fast as the records behind it.', size: 'heading' },
      {
        text: 'Where dispensing is recorded on paper, a trace means hours of matching.',
        size: 'body',
      },
    ],
  },
  main: {
    heading: 'How it works',
    rows: [
      {
        title: 'Links are written at dispensing.',
        paras: [
          'When a material lot is dispensed into a batch, the link is recorded in the same transaction. It cannot be forgotten.',
        ],
      },
      {
        title: 'Forward trace.',
        paras: [
          'Pick a material lot. See every batch it was dispensed into, with the state and product of each.',
        ],
      },
      {
        title: 'Backward trace.',
        paras: [
          'Pick a batch. See every material lot used, their suppliers, the equipment used and the operators who dispensed and signed.',
        ],
      },
      {
        title: 'Nothing hidden.',
        paras: ['Rejected, quarantined and expired lots appear in a trace with their state.'],
      },
      {
        title: 'Fast enough to use.',
        paras: [
          'Traces are built to answer in interactive time on a realistic volume of records.',
        ],
      },
      {
        title: 'Exportable.',
        paras: ['A trace result can be exported as a sealed evidence package.'],
      },
    ],
  },
  after: [
    {
      kind: 'note',
      label: 'Not yet',
      body: 'The forward trace ends at the batch. Tracing onward through consignments and distributors is planned, not in this release.',
    },
  ],
};

export const recordLocking: PlatformPageContent = {
  path: '/platform/record-locking',
  hero: {
    visual: {
      src: '/website/heroes/platform-record-locking-hero.webp',
      alt:
        'A closed and locked batch record, with a notice that its stages, readings and ' +
        'signatures can no longer be changed, beside the corrections that were made while it ' +
        'was still open.',
    },
    breadcrumb: crumb('Record Locking', '/platform/record-locking'),
    title: 'Approved means approved.',
    standfirst: 'Locked at the server, not just greyed out on the screen.',
    status: { label: 'STATUS', detail: 'Built.' },
  },
  main: {
    heading: 'How it works',
    rows: [
      {
        title: 'Locked by state.',
        paras: [
          'When a record reaches a locked state (an approved formula, a released batch, an issued certificate, a closed deviation) it becomes read-only.',
        ],
      },
      {
        title: 'Enforced in the service.',
        paras: [
          'The rule is applied where the data is written. A direct call to the system is refused in the same way as a click.',
        ],
      },
      {
        title: 'Changes make versions.',
        paras: [
          'To change something that is locked, you create a new version. The old one stays, unchanged.',
        ],
      },
      {
        title: 'Corrections are visible.',
        paras: [
          'Where a correction to an earlier entry is allowed, it records both values and the reason.',
        ],
      },
      { title: 'Nothing silently overwritten.', paras: ['The audit trail shows every attempt.'] },
    ],
  },
};

export const rolesAndPermissions: PlatformPageContent = {
  path: '/platform/roles-and-permissions',
  hero: {
    visual: {
      src: '/website/heroes/platform-roles-and-permissions-hero.webp',
      alt:
        'A roles and permissions matrix: each role in a row, each section in a column, and each ' +
        'cell set to act, view or no access, with the QA release role held by one person.',
    },
    breadcrumb: crumb('Roles and Permissions', '/platform/roles-and-permissions'),
    title: 'Control who can act, not just who can see.',
    standfirst: 'A QC analyst records results. A QA authority releases the batch.',
    status: { label: 'STATUS', detail: 'Built.' },
  },
  problem: {
    label: 'The problem',
    lines: [
      { text: 'Most systems control which pages a person can open.', size: 'heading' },
      { text: 'That is not the same as controlling who can do what.', size: 'heading' },
    ],
  },
  main: {
    heading: 'How it works',
    rows: [
      {
        title: 'Step permissions.',
        paras: [
          'Permissions attach to actions: release a batch, close a deviation, approve a formula, sign a clearance.',
        ],
      },
      {
        title: '78 permission flags.',
        paras: [
          'Fine-grained enough to model the difference between a departmental manager and a director.',
        ],
      },
      {
        title: 'Custom roles.',
        paras: ['Define roles that match your organisation chart, not ours.'],
      },
      {
        title: 'Different authority by type.',
        paras: [
          'An SOP formatting change does not need the same authority as a manufacturing site change.',
        ],
      },
      {
        title: 'Enforced everywhere.',
        paras: [
          'The same rules apply whether a user clicks a button or calls the system directly.',
        ],
      },
    ],
  },
};

export const configuration: PlatformPageContent = {
  path: '/platform/configuration',
  hero: {
    visual: {
      src: '/website/heroes/platform-configuration-hero.webp',
      alt:
        'A company settings screen part-way through setup, with sections for sites and ' +
        'departments, people and invitations, roles, approval rules, products, materials and ' +
        'release conditions.',
    },
    breadcrumb: crumb('Configuration', '/platform/configuration'),
    title: 'Built to be configured. Not forced onto you.',
    standfirst: 'Two manufacturers making the same product do not run the same process.',
    status: {
      label: 'STATUS',
      detail:
        'Built for the lifecycle engine and roles. Extended across the manufacturing products as they enter the pilot.',
    },
  },
  main: {
    heading: 'What you can set',
    rows: [
      { title: 'Stage sequences per product.', paras: ['Your stages, in your order.'] },
      { title: 'Release conditions.', paras: ['Each one a block or a warning.'] },
      { title: 'Approval chains.', paras: ['Who approves what, in what order.'] },
      {
        title: 'Certificate templates.',
        paras: ['Header, parameters, acceptance criteria and footer.'],
      },
      { title: 'Training rules.', paras: ['Which roles train on which documents.'] },
      { title: 'Zones and schedules.', paras: ['For environmental monitoring and cleaning.'] },
      //  The frame gives this last row no description. Left empty rather
      //  than invented.
      { title: 'Licence types and renewal lead times.', paras: [] },
    ],
  },
  after: [
    {
      kind: 'statement',
      label: 'What it means',
      lines: [
        {
          text: 'A new company can be set up without writing code or editing a database. We test that by having someone who did not build the platform set up a second company from nothing.',
          size: 'heading',
        },
      ],
    },
  ],
};

export const evidenceExport: PlatformPageContent = {
  path: '/platform/evidence-export',
  hero: {
    visual: {
      src: '/website/heroes/platform-evidence-export-hero.webp',
      alt:
        'A sealed evidence package from a backward trace, listing each file with its hash, ' +
        'confirming all seven match the audit chain, and explaining what a mismatch would mean.',
    },
    breadcrumb: crumb('Evidence Export', '/platform/evidence-export'),
    title: 'An inspection pack that assembles itself.',
    standfirst: 'What you hand over can be verified as unaltered.',
    status: { label: 'STATUS', detail: 'Built.' },
  },
  main: {
    heading: 'How it works',
    rows: [
      { title: 'Audit sessions.', paras: ['Create a session for a specific inspection or audit.'] },
      {
        title: 'Assembled from the record.',
        paras: [
          'The system gathers the relevant batch records, CAPAs, deviations, SOPs, licences, controls and change controls into one package.',
        ],
      },
      {
        title: 'Sealed.',
        paras: [
          'The export carries an integrity manifest. Anyone can check that what they were given is what the system produced.',
        ],
      },
      {
        title: 'Verified.',
        paras: ['The audit trail’s hash chain is verified as part of the export.'],
      },
    ],
  },
  after: [
    {
      kind: 'statement',
      label: 'What it changes',
      lines: [
        {
          text: 'The week before an inspection is no longer spent finding documents.',
          size: 'heading',
        },
      ],
    },
  ],
};

export const securityAndTenantIsolation: PlatformPageContent = {
  path: '/platform/security-and-tenant-isolation',
  hero: {
    breadcrumb: crumb('Security and Tenant Isolation', '/platform/security-and-tenant-isolation'),
    title: 'Your data is yours, and nobody else’s.',
    standfirst: 'Each company’s records are separated at the database level.',
    status: { label: 'STATUS', detail: 'Built, and tested continuously.' },
    //  Drawn, not exported — the one hero visual in the design that is a real
    //  diagram rather than a placeholder for an app screen.
    visualNode: <TenantIsolationVisual />,
  },
  main: {
    heading: 'How it works',
    rows: [
      {
        title: 'Isolated by company.',
        paras: [
          'Every record belongs to a company. The database enforces that one company cannot read another’s, whatever the application does.',
        ],
      },
      {
        title: 'Tested, not assumed.',
        paras: [
          'We test isolation with a second company acting as the attacker, on every table. The tests run on every release.',
        ],
      },
      {
        title: 'Rules enforced on the server.',
        paras: [
          'Gates, signatures and locks apply to direct calls as well as clicks. We attempt to bypass them ourselves before anyone else does.',
        ],
      },
      {
        title: 'Sealed outputs.',
        paras: ['Evidence packages and certificates can be verified as unaltered.'],
      },
      {
        title: 'Backups that have been restored.',
        paras: ['Not only configured. Restored, and timed.'],
      },
    ],
  },
  after: [
    {
      kind: 'note',
      label: 'What we do not claim',
      body: 'We do not claim certifications we do not hold. We do not claim the platform is validated. See Security and Trust for the full position.',
    },
  ],
};

export const PLATFORM_PAGES: PlatformPageContent[] = [
  lifecycleEngine,
  electronicSignatures,
  auditTrail,
  lotGenealogy,
  recordLocking,
  rolesAndPermissions,
  configuration,
  evidenceExport,
  securityAndTenantIsolation,
];
