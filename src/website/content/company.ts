/**
 * The eight Company pages — WB-C01 … WB-C08.
 *
 * Copy transcribed from the frames.
 *
 * PLACEHOLDERS ARE KEPT AS PLACEHOLDERS. Five of these pages have square
 * brackets where real detail belongs: three advisor entries, four email
 * addresses, the hosting and retention statement, early-adopter terms, and
 * the company's registration details. None of it is invented here. Writing a
 * plausible advisor name, or a plausible security contact, would put words
 * in a real practitioner's mouth and publish an address that does not work.
 * The brackets make it obvious what still has to be filled in, which is the
 * same reason the designer left them.
 *
 * WB-C07 is the most careful page on the site and the most important to get
 * right: it says in terms that the platform is NOT validated, that no
 * certifications are held, and that Criateur does not guarantee compliance —
 * the obligation stays with the manufacturer. Those three statements must
 * survive any future edit of this file.
 */

import type { CompanyPageContent } from '../templates/CompanyPage';

const crumb = (label: string, href: string) => [
  { label: 'Company', href: '/company' },
  { label, href },
];

export const about: CompanyPageContent = {
  path: '/company/about-criateur',
  hero: {
    breadcrumb: crumb('About Criateur', '/company/about-criateur'),
    title: 'Built in Lagos. For manufacturers here.',
    demo: false,
  },
  blocks: [
    {
      kind: 'statement',
      label: 'The problem we kept seeing.',
      lines: [
        {
          text: 'Nigerian manufacturers are held to standards that are genuinely demanding.',
          size: 'heading',
        },
        { text: 'NAFDAC inspects.', size: 'body' },
        { text: 'SON certifies.', size: 'body' },
        { text: 'Multinational partners audit.', size: 'body' },
        {
          text: 'WHO prequalification is within reach for those who pursue it.',
          size: 'body',
        },
        { text: 'The compliance work happens.', size: 'heading' },
        { text: 'What is missing is infrastructure that matches it.', size: 'heading' },
        {
          text: 'The global platforms were built for other regulators and priced for other markets. What is left is spreadsheets, shared drives and institutional memory.',
          size: 'body',
        },
        {
          text: 'Which works, until the person holding it is on leave the week an inspector arrives.',
          size: 'body',
        },
      ],
    },
    {
      kind: 'statement',
      label: 'Criateur exists to close that gap.',
      lines: [
        { text: 'Not a foreign system adapted for Nigeria.', size: 'heading' },
        {
          text: 'One built here, for the regulators our customers actually answer to.',
          size: 'heading',
        },
      ],
    },
    {
      kind: 'statement',
      label: 'Why a chain, and not just modules.',
      lines: [
        {
          text: 'Any quality system holds documents. Any production system runs a line. Neither knows what the other knows.',
          size: 'body',
        },
        {
          text: 'What nobody in this market offers is the connection: a material lot traced into the batch it was dispensed into, a deviation raised against that batch that blocks its release, and a certificate generated from the results of the batch that passed.',
          size: 'body',
        },
        { text: 'That chain is what we are building.', size: 'heading' },
      ],
    },
    {
      kind: 'statement',
      label: 'Nigeria first. Then the continent.',
      lines: [
        {
          text: 'The same problem exists across Africa. Ghana FDA. SAHPRA. PPB. And the harmonisation coming through the African Medicines Agency.',
          size: 'body',
        },
        {
          text: 'We are starting where the pressure is highest and the gap is widest.',
          size: 'heading',
        },
      ],
    },
  ],
};

export const ourApproach: CompanyPageContent = {
  path: '/company/our-approach',
  hero: {
    breadcrumb: crumb('Our Approach', '/company/our-approach'),
    title: 'How we build.',
    standfirst: 'Details come from people who have been through it.',
    demo: false,
  },
  blocks: [
    {
      kind: 'prose',
      lines: [
        {
          text: 'Every module is reviewed by quality and regulatory practitioners at Nigerian manufacturers. They tell us where our assumptions are wrong. We fix them.',
          size: 'body',
        },
        { text: 'That is why the details are what they are.', size: 'heading' },
        {
          text: 'Renewal alerts start at twelve months, not ninety days.',
          size: 'body',
        },
        {
          text: 'A compliance directive pauses an application rather than restarting it.',
          size: 'body',
        },
        {
          text: 'A batch cannot be released by whoever happens to be logged in.',
          size: 'body',
        },
        {
          text: 'An out-of-specification reading warns the operator without blocking them, because they may be about to correct it.',
          size: 'body',
        },
        {
          text: 'A CAPA is not created every time a control fails, because observing a problem is not the same as deciding to act on it. A person decides.',
          size: 'body',
        },
        {
          text: 'None of that came from us. It came from people who have done the work.',
          size: 'heading',
        },
      ],
    },
    {
      kind: 'rows',
      heading: 'Our principles',
      rows: [
        {
          title: 'Honest about state.',
          paras: [
            'We say what is built, what is in build and what is planned. Overclaiming to a quality professional is the fastest way to lose them, and they are right to test it.',
          ],
        },
        {
          title: 'Evidence, not assertion.',
          paras: [
            'Every action logged and verifiable. A compliance system that cannot prove its own integrity is not a compliance system.',
          ],
        },
        {
          title: 'Enforced where it counts.',
          paras: [
            'Rules apply on the server, not just on the screen. We try to bypass them ourselves before anyone else does.',
          ],
        },
        {
          title: 'Local by design.',
          paras: [
            'NAFDAC, SON, PCN and the NDPA are not a configuration layer. They are where we started.',
          ],
        },
      ],
    },
  ],
};

export const advisors: CompanyPageContent = {
  path: '/company/advisors',
  hero: {
    breadcrumb: crumb('Advisors', '/company/advisors'),
    title: 'Advisors.',
    standfirst: 'Quality, regulatory and compliance practitioners who review what we build.',
    demo: false,
  },
  blocks: [
    {
      kind: 'prose',
      lines: [
        {
          text: 'They have run quality operations, led regulatory affairs and worked on the regulator’s side. They read our work and tell us where it does not match practice.',
          size: 'body',
        },
      ],
    },
    {
      //  Three placeholder entries, exactly as the frame has them. Naming a
      //  real practitioner who has not agreed to be named would be a
      //  fabricated endorsement, so these stay bracketed until the company
      //  supplies the names.
      kind: 'rows',
      rows: [
        {
          title: '[ Advisor name ]',
          paras: [
            '[ Role and organisation ]',
            '[ Two lines on what they have done and what they review for us ]',
          ],
        },
        {
          title: '[ Advisor name ]',
          paras: [
            '[ Role and organisation ]',
            '[ Two lines on what they have done and what they review for us ]',
          ],
        },
        {
          title: '[ Advisor name ]',
          paras: [
            '[ Role and organisation ]',
            '[ Two lines on what they have done and what they review for us ]',
          ],
        },
      ],
    },
  ],
};

export const pilotProgramme: CompanyPageContent = {
  path: '/company/pilot-programme',
  hero: {
    breadcrumb: crumb('Pilot Programme', '/company/pilot-programme'),
    title: 'Work with us on your own process.',
    standfirst: 'A pilot is how a company starts, and how the product gets sharper.',
    demo: false,
  },
  blocks: [
    {
      kind: 'statement',
      label: 'What it is',
      lines: [
        {
          text: 'A company-level agreement. We put Criateur against one part of your real operation, at our cost, and you tell us where it is right and where it is wrong.',
          size: 'body',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How it starts',
      steps: [
        {
          title: 'Twenty minutes.',
          body: 'A conversation about how your operation runs. Your questions first.',
        },
        {
          title: 'A demonstration.',
          body: 'The chain walked on seeded data, then the parts of your process that matter most to you.',
        },
        {
          title: 'One part of your operation.',
          body: 'We choose together: batch release, deviations, licences, training. The one where the pain is sharpest.',
        },
        {
          title: 'Configuration.',
          body: 'We configure Criateur to your process. Your stages. Your conditions. Your templates.',
        },
        {
          title: 'Use and review.',
          body: 'Your team uses it. We review it with you regularly.',
        },
        { title: 'Adoption.', body: 'If it fits, it becomes your system.' },
      ],
    },
    {
      kind: 'statement',
      label: 'What we ask of you',
      lines: [
        {
          text: 'Your time, access to the process, and honest feedback. Your feedback is welcome and it is not binding. We decide what we build.',
          size: 'body',
        },
      ],
    },
    {
      kind: 'statement',
      label: 'What you get',
      lines: [
        {
          text: 'A system configured to your process, direct influence on what we build next, and early-adopter terms [ to be set out in the pilot agreement ].',
          size: 'body',
        },
      ],
    },
    {
      kind: 'statement',
      label: 'Where we are',
      lines: [
        {
          text: 'The compliance and regulatory products are built. The manufacturing layer is in build and enters pilot use in November.',
          size: 'body',
        },
        { text: 'A simple agreement protects both sides.', size: 'heading' },
        {
          text: 'Confidentiality in both directions. You own your data. We own the software.',
          size: 'body',
        },
      ],
    },
  ],
};

export const careers: CompanyPageContent = {
  path: '/company/careers',
  hero: {
    breadcrumb: crumb('Careers', '/company/careers'),
    title: 'Careers.',
    standfirst: 'We are a small team building something specific.',
    demo: false,
  },
  blocks: [
    {
      kind: 'prose',
      lines: [
        {
          text: 'We are building compliance software for regulated manufacturers in Africa, starting in Nigeria. The work is detailed, the customers are sceptical, and the standard is high.',
          size: 'body',
        },
      ],
    },
    {
      kind: 'statement',
      label: 'What we value',
      lines: [
        {
          text: 'Precision about what is true. Care with detail. Respect for the people on a production floor.',
          size: 'body',
        },
      ],
    },
    {
      kind: 'statement',
      label: 'Open roles',
      lines: [
        {
          text: 'We have no open roles at present. If your work is in pharmaceutical quality, regulatory affairs or software for regulated industries, write to [ careers email ] and tell us what you do.',
          size: 'body',
        },
      ],
    },
  ],
};

export const contact: CompanyPageContent = {
  path: '/company/contact',
  hero: {
    breadcrumb: crumb('Contact', '/company/contact'),
    title: 'Get in touch.',
    standfirst:
      'Manufacturer, regulatory professional, or just curious about what we are building. We would like to hear from you.',
    demo: false,
  },
  blocks: [
    {
      //  Every address is the frame's placeholder. The one that looks real,
      //  [hello@criateur.com], is bracketed in the design too; it is not
      //  unbracketed here on the strength of looking plausible.
      kind: 'rows',
      rows: [
        { title: 'General enquiries', paras: ['[ hello@criateur.com ]'] },
        { title: 'Pilots and partnerships', paras: ['[ email ]'] },
        { title: 'Support for pilot users', paras: ['[ email ]'] },
        { title: 'Careers', paras: ['[ email ]'] },
        { title: 'Where we are', paras: ['Lagos, Nigeria'] },
      ],
    },
    {
      kind: 'statement',
      label: 'Working in quality or regulatory affairs?',
      lines: [
        {
          text: 'We build this with practitioners. If you would tell us where we have got something wrong, we would genuinely like to hear it. Write to us and mention your role.',
          size: 'body',
        },
      ],
    },
  ],
};

export const securityAndTrust: CompanyPageContent = {
  path: '/company/security-and-trust',
  hero: {
    breadcrumb: crumb('Security and Trust', '/company/security-and-trust'),
    title: 'Security and trust.',
    standfirst: 'What we do, and what we do not claim.',
    demo: false,
  },
  blocks: [
    {
      kind: 'rows',
      heading: 'What we do',
      rows: [
        {
          title: 'Separate companies at the database level.',
          paras: [
            'One company cannot read another’s records. We test this on every table, with a second company acting as the attacker, on every release.',
          ],
        },
        {
          title: 'Enforce rules on the server.',
          paras: ['Gates, signatures and locks apply to direct calls as well as clicks.'],
        },
        {
          title: 'Record everything in a tamper-evident trail.',
          paras: ['Append-only, hash-chained, verifiable on demand.'],
        },
        {
          title: 'Seal what leaves.',
          paras: ['Evidence packages and certificates can be verified as unaltered.'],
        },
        {
          title: 'Test restores.',
          paras: ['Backups are restored and timed, not just configured.'],
        },
      ],
    },
    {
      kind: 'statement',
      label: 'Where your data is',
      lines: [
        {
          text: '[ Hosting provider and region. Encryption in transit and at rest. Backup frequency. Retention. Deletion on request. To be completed from the one-page technical statement. ]',
          size: 'body',
        },
      ],
    },
    {
      kind: 'statement',
      label: 'Personal data',
      lines: [
        {
          text: 'We handle personal data in line with the Nigeria Data Protection Act. See our Privacy Policy.',
          size: 'body',
        },
      ],
    },
    {
      //  The three disclaimers. See this file's header: they are the point of
      //  the page and must survive any edit.
      kind: 'rows',
      heading: 'What we do not claim',
      tone: 'white',
      rows: [
        {
          title: 'We do not claim the platform is validated.',
          paras: [
            'Computerised system validation is a defined process with defined evidence. We have not completed it. If you are piloting, we will agree with your QA team what evidence is needed before anything is used in a regulated decision.',
          ],
        },
        {
          title: 'We do not claim certifications we do not hold.',
          paras: ['If that changes, this page will say so, with the certificate.'],
        },
        {
          title: 'We do not claim that Criateur guarantees compliance.',
          paras: ['It supports your compliance. The obligation stays with the manufacturer.'],
        },
      ],
    },
    { kind: 'note', label: 'Report a security concern', body: '[ security email ]' },
  ],
};

export const legalAndPrivacy: CompanyPageContent = {
  path: '/company/legal-and-privacy',
  hero: {
    breadcrumb: crumb('Legal and Privacy', '/company/legal-and-privacy'),
    title: 'Legal and privacy.',
    standfirst: 'The documents that govern your use of this site and our services.',
    demo: false,
  },
  blocks: [
    {
      //  Rows, not links: WB-SEO defines no URL for a privacy policy or terms
      //  of use, and there is no cookie consent mechanism for a "Cookie
      //  Settings" control to open — which is also why the footer omits it.
      //  Three dead links on the legal page would be a poor joke.
      kind: 'rows',
      rows: [
        {
          title: 'Privacy Policy',
          paras: [
            'What we collect, why, how long we keep it, who can see it, and how to have it removed.',
          ],
        },
        { title: 'Terms of Use', paras: ['The terms for using this website.'] },
        { title: 'Cookie Settings', paras: [] },
        {
          title: 'Company details',
          paras: ['[ Registered company name, registration number, registered address. ]'],
        },
      ],
    },
  ],
  //  The only page in the design with no closing band.
  closing: false,
};

export const COMPANY_PAGES: CompanyPageContent[] = [
  about,
  ourApproach,
  advisors,
  pilotProgramme,
  careers,
  contact,
  securityAndTrust,
  legalAndPrivacy,
];
