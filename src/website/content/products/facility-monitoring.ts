/**
 * /products/facility-monitoring — WB-P10.
 *
 * Copy transcribed from the frame.
 *
 * The last row, "Attached to the facility.", exists to correct an assumption
 * the rest of the site invites: that every record hangs off a batch. These
 * logs do not, and saying so is the point of the row. It is one sentence and
 * it is easy to drop as filler. It is not filler.
 */

import type { ProductPageContent } from '../../templates/ProductPage';

const facilityMonitoring: ProductPageContent = {
  path: '/products/facility-monitoring',

  hero: {
    visual: {
      src: '/website/heroes/products-facility-monitoring-hero.webp',
      alt:
        'An environmental monitoring trend for a compression hall, plotting settle-plate counts ' +
        'rising week by week past the alert limit and over the action limit, with the zones ' +
        'listed beneath.',
    },
    breadcrumb: [
      { label: 'Products', href: '/products' },
      { label: 'Facility Monitoring', href: '/products/facility-monitoring' },
    ],
    title: 'The facility is part of the record.',
    standfirst: 'Logs that are scored, scheduled and linked to what they affect.',
    status: {
      label: 'STATUS',
      detail: 'In build. Shown in the pilot from November.',
    },
  },

  problem: {
    label: 'The problem',
    lines: [
      {
        text: 'Environmental monitoring, cleaning, water and pest control are the logs an inspector asks for second.',
        size: 'body',
      },
      { text: 'Usually they are kept in a binder.', size: 'heading' },
    ],
  },

  howItWorks: {
    heading: 'How it works',
    rows: [
      {
        title: 'Environmental monitoring.',
        paras: [
          'Surface swabs and air sampling by zone, against limits you set. Each result is scored as within or outside the limit.',
        ],
      },
      {
        title: 'Schedules and alerts.',
        paras: [
          'A test schedule per zone: daily, weekly or monthly. Overdue and failed tests alert the owner.',
        ],
      },
      {
        title: 'Trends.',
        paras: [
          'A trend view shows counts rising over time, so a pattern is seen before a failure.',
        ],
      },
      {
        title: 'Cleaning records.',
        paras: [
          'Date, operator, method, chemicals, contact time, and the line or zone. Deep cleaning schedules with overdue alerts.',
        ],
      },
      {
        title: 'Linked.',
        paras: [
          'An environmental result links to the cleaning record for the same zone and date. A changeover verification links to the cleaning it verifies.',
        ],
      },
      {
        title: 'Water treatment.',
        paras: ['Source, treatment method, testing frequency, results and the testing laboratory.'],
      },
      {
        title: 'Pest control.',
        paras: [
          'Provider, method, date, findings and corrective actions. A finding that needs action creates a task with an owner and a due date.',
        ],
      },
      {
        title: 'Attached to the facility.',
        paras: ['These logs belong to the facility, not to a single batch.'],
      },
    ],
  },

  related: {
    connectsTo: [
      { label: 'Batch Records (changeover and clearance)', href: '/products/batch-records' },
      { label: 'Deviations and CAPA', href: '/products/deviations-and-capa' },
      { label: 'Evidence Export', href: '/platform/evidence-export' },
    ],
    configure: 'Zones. Limits. Schedules.',
  },
};

export default facilityMonitoring;
