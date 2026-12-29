/**
 * The Company pages — WB-C01 … WB-C09.
 *
 * WB-C03, Advisors, was removed from the design and is removed here: the
 * Company index no longer lists it and no frame remains for it. WB-C09,
 * Privacy Policy, is new and is at the foot of this file.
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
    title: 'Built with practitioners for Nigerian regulated manufacturing.',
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
        {
          text: 'Most enterprise quality and manufacturing systems are adapted from Western markets, carrying heavy implementation overhead and rigid workflows that ignore how Nigerian factories actually run. Meanwhile, local manufacturers rely on fragmented paper batch records, disconnected spreadsheets, and last-minute audit scrambles to satisfy NAFDAC, SON, and PCN requirements.',
          size: 'body',
        },
        {
          text: 'We founded Criateur to replace that friction with infrastructure engineered specifically for the Nigerian operational and regulatory environment.',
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
    title: 'Our Approach.',
    standfirst: 'Compliance is an operational discipline, not a quarterly scramble.',
    demo: false,
  },
  blocks: [
    {
      kind: 'prose',
      lines: [
        {
          text: 'We design systems that enforce quality at the exact moment work happens on the floor, eliminating the gap between daily production and audit readiness.',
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

export const pilotProgramme: CompanyPageContent = {
  path: '/company/pilot-programme',
  hero: {
    breadcrumb: crumb('Pilot Programme', '/company/pilot-programme'),
    title: 'Validate Criateur on your own production lines before any commitment.',
    standfirst:
      'We are partnering with a select group of Nigerian pharmaceutical and food manufacturers to run parallel, zero-cost floor pilots alongside existing paper workflows.',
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
          text: 'Access to your QA and production leads, time on the floor to map your workflows accurately, and candid feedback wherever the system needs refinement to fit your operations.',
          size: 'body',
        },
      ],
    },
    {
      kind: 'statement',
      label: 'What you get',
      lines: [
        {
          text: 'Full platform access, workflow configuration, operator onboarding, and dedicated engineering support at zero software or setup cost during the pilot period.',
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
      //  THESE WERE ALL PLACEHOLDERS AND THREE OF THEM ARE NOT ANY MORE.
      //  The design has since filled in general enquiries, pilots and
      //  support; they are unbracketed here because the frame unbracketed
      //  them, not because they look plausible.
      //
      //  Careers is still bracketed in the design — the frame literally
      //  reads "[hello@criateur.com", open bracket and no close — so it
      //  stays a placeholder here. Guessing that it is the same address as
      //  general enquiries would be inventing a routing decision.
      kind: 'rows',
      rows: [
        { title: 'General enquiries', paras: ['hello@criateur.com'] },
        { title: 'Pilots and partnerships', paras: ['partnership@criateur.com'] },
        { title: 'Support for pilot users', paras: ['partnership@criateur.com'] },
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
      //  This also absorbs half of the Pilot Programme's old "Where we
      //  are" block, which the design dropped: the data-ownership sentence
      //  is here now. Its build-status sentence is still on the industries
      //  pages and on every product page's status line. Its confidentiality
      //  sentence — "Confidentiality in both directions. We own the
      //  software." — is in neither the design nor the site any more.
      //
      //  WAS A PLACEHOLDER, NOW A COMMITMENT. The design dropped "Where
      //  your data is" — hosting region, encryption, backup frequency, all
      //  still unwritten — and put this in its place. Nothing here is
      //  invented: it is the frame's sentence, and the same statement
      //  appears under "Data in the platform" on the Privacy Policy.
      kind: 'statement',
      label: 'Operational Data Ownership',
      lines: [
        {
          text: 'During pilot and production deployments, manufacturers retain ownership of all batch records, SOPs, formulations, and quality data entered into Criateur.',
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
      //  STILL ROWS, BUT ONE OF THEM IS NOW A REAL PAGE. The design has
      //  added WB-C09, so /company/privacy-policy exists and the Privacy
      //  Policy row links to it. Terms of Use and Cookie Settings remain
      //  rows: the design still defines no page for the first and there is
      //  no cookie consent mechanism for the second to open. Dead links on
      //  the legal page would be a poor joke.
      //
      //  The company details are no longer a placeholder — the design
      //  gives the registered name and number. The address is still absent
      //  there, so it is still absent here.
      kind: 'rows',
      rows: [
        {
          title: 'Privacy Policy',
          href: '/company/privacy-policy',
          paras: [
            'What we collect, why, how long we keep it, who can see it, and how to have it removed.',
          ],
        },
        { title: 'Terms of Use', paras: ['The terms for using this website.'] },
        { title: 'Cookie Settings', paras: [] },
        {
          title: 'Company details',
          paras: ['CRIATEUR LTD, RC - 7864651', '[ Registered address. ]'],
        },
      ],
    },
  ],
  //  The only page in the design with no closing band.
  closing: false,
};

/**
 * WB-C09, the page the design added after this file was first written.
 *
 * TRANSCRIBED, NOT COMPOSED. It is a privacy notice, so every line below
 * is the frame's own wording and the square brackets are the frame's own
 * too — [registered address], [6 months], [21 days], [hosting provider]
 * and the rest are unresolved in the design and stay unresolved here.
 * Filling them from what looks reasonable would be inventing the terms on
 * which a company processes personal data, which is not a thing to guess.
 *
 * THE FRAME HOLDS TWO DRAFTS. "Legal" contains two children both named
 * "Privacy Policy body 1", 2403px and 2533px tall, stacked. They differ:
 * the taller one names the service-provider categories under "Who can
 * see it" and adds a "Transfers outside Nigeria" section, where the
 * shorter one says only that staff and trusted providers can see it. The
 * taller is transcribed here on the reasoning that it is a superset and
 * says more rather than less about where data goes — but that is a guess
 * about which draft is current, and the page went live before it could
 * be confirmed. One detail argues the other way and is worth weighing:
 * the SHORTER draft carries a real date, "December 27, 2026", where the
 * taller one still says "[date of publication]". If the shorter one
 * turns out to be the current draft, this page is transcribed from the
 * wrong one and the sections differ, so it is worth settling.
 *
 * LIVE WITH ITS PLACEHOLDERS STILL IN IT, DELIBERATELY. The concern was
 * put to the owner — a privacy notice carrying visible placeholders
 * reads as the policy while telling a reader nothing they could rely on
 * — and the decision was to publish it anyway and fill the brackets in
 * later. So the gaps above are known and accepted, not overlooked.
 *
 * Which means: every bracket in this page is an open item on a public
 * page, not a note to a future editor. Closing them is the work that
 * remains, and nothing here should be filled in by inference.
 */
export const privacyPolicy: CompanyPageContent = {
  path: '/company/privacy-policy',
  hero: {
    breadcrumb: crumb('Privacy Policy', '/company/privacy-policy'),
    title: 'Privacy policy.',
    standfirst:
      'This policy explains what we collect through criateur.com, why, how long we keep it, who can see it, and how to have it removed.',
    demo: false,
  },
  blocks: [
    {
      kind: 'note',
      label: 'Last updated',
      body: '[ Date of publication. ]',
    },
    {
      kind: 'rows',
      rows: [
        {
          title: 'Who we are',
          paras: [
            'CRIATEUR LTD (RC 7864651), [ registered address ], is responsible for the personal data described here. Contact us at hello@criateur.com.',
            '[ Data protection officer: name and contact. ]',
          ],
        },
        {
          title: 'What we collect',
          paras: [
            'When you request a demo, apply for a pilot or contact us, we collect the business contact details you give us: your name, work email, role, company name and the details of your inquiry.',
            '[ We also collect technical information, such as your IP address, browser type and the pages you visit. ]',
          ],
        },
        {
          title: 'Why we use it',
          paras: [
            'Each use of your information is listed with its lawful basis.',
            'Respond to your inquiry — [ legitimate interests ].',
            'Schedule a product walkthrough — [ legitimate interests, or steps you asked for before a contract ].',
            'Coordinate a pilot evaluation — [ steps you asked for before a contract, or performing one ].',
            'Run non-essential cookies, if used — your consent.',
            'We do not sell, rent or trade contact lists. [ We do not make decisions about you by automated means alone. ]',
          ],
        },
        {
          title: 'Who can see it',
          paras: [
            'Criateur staff who handle your inquiry can see your information. We also use service providers that process it for us: [ hosting provider ], [ email provider ], [ CRM or scheduling tool ], [ analytics provider ].',
            'We may disclose information where the law requires it.',
          ],
        },
        {
          title: 'Transfers outside Nigeria',
          paras: [
            '[ Some of our providers store information in [ countries ]. We transfer it only where Nigerian law allows, using [ the safeguard relied on ]. ]',
          ],
        },
        {
          title: 'How long we keep it',
          paras: [
            'Inquiries that do not lead to a pilot or contract — [ 6 months ] after our last contact.',
            'Inquiries that lead to a pilot or contract — [ 24 months ] after the relationship ends, or longer where the law requires.',
            'We then delete the information.',
          ],
        },
        {
          title: 'Your rights',
          paras: [
            'You can ask us to confirm whether we hold your data and give you a copy, correct anything inaccurate, or delete it.',
            'You can also ask us to restrict how we use it while a request or objection is being settled, or to stop using it, including for any direct marketing.',
            'Where we rely on your consent, you can withdraw it at any time.',
          ],
        },
        {
          title: 'How to have it removed',
          paras: [
            'Email hello@criateur.com with the subject "Privacy request" and tell us what you would like us to do. We may need to confirm your identity. We aim to reply within [ 21 days ].',
            'If you are not satisfied, you can complain to the Nigeria Data Protection Commission (ndpc.gov.ng).',
          ],
        },
        {
          title: 'Cookies',
          paras: [
            '[ We ask for your consent before using non-essential cookies. You can change your choice at any time. ]',
          ],
        },
        {
          title: 'Data in the platform',
          paras: [
            'This policy covers our website. Manufacturers retain ownership of the batch records, SOPs, formulations and quality data they enter into Criateur during pilots and production use.',
            'Our agreement with each manufacturer covers how we handle that data. To request a data processing agreement, email hello@criateur.com.',
          ],
        },
        {
          title: 'Changes to this policy',
          paras: ['We will post any changes on this page and update the date at the top.'],
        },
      ],
    },
  ],
  //  Same as Legal and Privacy: a legal page carries no closing call to action.
  closing: false,
};

export const COMPANY_PAGES: CompanyPageContent[] = [
  about,
  ourApproach,
  pilotProgramme,
  careers,
  contact,
  securityAndTrust,
  legalAndPrivacy,
  privacyPolicy,
];
