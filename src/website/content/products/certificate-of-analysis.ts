/**
 * /products/certificate-of-analysis — WB-P06.
 *
 * Copy transcribed from the frame.
 *
 * The last paragraph of "Verifiable." names counterfeit medicine as the reason
 * the QR code exists. It is the one place on the site that gives a market
 * reason rather than a compliance reason, and it is why the feature is on the
 * page at all. Keep it.
 */

import type { ProductPageContent } from '../../templates/ProductPage';

const certificateOfAnalysis: ProductPageContent = {
  path: '/products/certificate-of-analysis',

  hero: {
    visual: {
      src: '/website/heroes/products-certificate-of-analysis-hero.webp',
      alt:
        'A certificate of analysis for a paracetamol batch, with the manufacturer, registration ' +
        'and batch details above a table of test results against their acceptance criteria, ' +
        'each marked as passing.',
    },
    breadcrumb: [
      { label: 'Products', href: '/products' },
      { label: 'Certificate of Analysis', href: '/products/certificate-of-analysis' },
    ],
    title: 'From released batch to certificate in one click.',
    standfirst: 'Generated from the results. Not typed from them.',
    status: {
      label: 'STATUS',
      detail: 'In build. Shown in the pilot from November.',
    },
  },

  problem: {
    label: 'The problem',
    lines: [
      {
        text: 'A certificate typed from a spreadsheet is a second place for an error.',
        size: 'heading',
      },
      { text: 'And a paper certificate is easy to copy.', size: 'heading' },
    ],
  },

  howItWorks: {
    heading: 'How it works',
    rows: [
      {
        title: 'One action.',
        paras: [
          'Once a batch is released, the certificate is generated from its QC results.',
        ],
      },
      {
        title: 'Your template.',
        paras: [
          'Company header, product details, test parameters, acceptance criteria and footer. Per product, or a company default.',
        ],
      },
      {
        title: 'A control number and a signature.',
        paras: [
          'Each certificate has a unique number, a version, a timestamp and a QA authorisation. Issuing it needs an electronic signature.',
        ],
      },
      {
        title: 'The results as they were.',
        paras: [
          'The certificate stores the results as at the moment of issue. If a result is corrected later, that produces a new version and marks the old one superseded. An issued certificate is never changed.',
        ],
      },
      {
        title: 'Archived with the batch.',
        paras: ['A PDF is generated and filed against the batch record.'],
      },
      {
        title: 'Verifiable.',
        paras: [
          'Each certificate carries a QR code. Scanning it opens a public page that confirms the certificate is genuine and whether it is current or superseded. It shows only the certificate number, product, batch number, issue date and issuing company.',
          'Counterfeit medicine is a real problem in this market. A pharmacist who can check a certificate with their phone has a control that a signature does not give them.',
        ],
      },
    ],
  },

  related: {
    connectsTo: [
      { label: 'Batch Release', href: '/products/batch-release' },
      { label: 'Batch Records', href: '/products/batch-records' },
      { label: 'Electronic Signatures', href: '/platform/electronic-signatures' },
      { label: 'Audit Trail', href: '/platform/audit-trail' },
    ],
    configure: 'Certificate templates, per product.',
  },
};

export default certificateOfAnalysis;
