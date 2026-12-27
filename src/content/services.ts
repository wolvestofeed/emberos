/**
 * The five offers, Scenario Lab, the /services page and the software-and-terms section. This file is the source of
 * truth for the Services page; the home page's Diagnostic block reads offer 01 from it.
 */
import type { ScenarioLabContent } from '@/components/consulting/ScenarioLab';
import type { SoftwareAndTermsContent } from '@/components/consulting/SoftwareAndTerms';
import { BOOKING_URL, BOOK_LABEL } from '@/config/site';

export interface Service {
  /** URL fragment on /services, e.g. `diagnostic`. */
  slug: string;
  numeral: string;
  name: string;
  /** One line under the name. */
  line: string;
  price: string;
}

export const services: Service[] = [
  {
    slug: 'diagnostic',
    numeral: '01',
    name: 'Basic Business Diagnostic',
    line: 'A fixed-fee look inside your kitchen and your books: assessing costs, where the money and the hours go, and the fixes that matter most.',
    price: 'Fixed fee $1,500',
  },
  {
    slug: 'diagnostic-2',
    numeral: '02',
    name: 'Deep Dive Diagnostic',
    line: 'An advanced assessment of your whole business: true costs, cash flow and productive labor hours, along with operations, marketing and menu development. Includes a review of your menu pricing and compensation model, and the fixes that matter most.',
    price: 'Starting at $2,500',
  },
  {
    slug: 'sustain',
    numeral: '03',
    name: 'Sustain',
    line: 'A monthly retainer for your first years: costing and pricing, the monthly close, staff scheduling, compensation modeling, quality control, SOPs and Austin organics compliance.',
    price: 'Starting at $1,000 a month',
  },
  {
    slug: 'launch',
    numeral: '04',
    name: 'Business Launch',
    line: 'Before you open: the operating systems, chart of accounts, costing & pricing models, opening budget & forecast, staffing plan & comp model, SOPs, built to run on day one.',
    price: 'Project fee starting at $2,500',
  },
  {
    slug: 'scale',
    numeral: '05',
    name: 'Growth & Expansion',
    line: 'Production planning, wholesale and CPG pricing, co-packing, time studies, and the move to a second unit or a commissary.',
    price: 'Project or retainer fee starting at $1,500',
  },
];

/** The offer with this numeral, so the sections below read '01', '02'… exactly as the cards do. */
export const offer = (numeral: string): Service => {
  const found = services.find((o) => o.numeral === numeral);
  if (!found) throw new Error(`No offer numbered ${numeral}`);
  return found;
};

/**
 * Scenario Lab (approved by Rob, 2026-12-27): its own offer, outside the numbered five, so `offer()`
 * lookups stay as they are. By quote: no figure goes in this file, the repo is public.
 */
export const scenarioLab: ScenarioLabContent = {
  slug: 'scenario-lab',
  logo: { src: '/brand/comptable/scenario-lab-horizontal-on-light.svg', alt: 'Scenario Lab by CompTable', width: 896, height: 200 },
  line: "A custom report on what a wage law, a new pay model or a benefits package would do to your labor cost and your staff's take-home pay, run through thousands of iterations before you change a thing.",
  price: 'By quote',
  included: {
    heading: 'What is included',
    items: [
      'Discovery: what you have, what you need to know, and the questions the report has to answer',
      'Processing: your roster, wages, tips and sales checked, loaded and run',
      'A written report set with the results for the owner, the staff and the guest',
      'Optional: my own analysis and a working session to go through it together',
    ],
  },
  audience: {
    heading: 'Who it is for',
    items: [
      { label: 'One business:', text: 'your own roster, one location or several' },
      { label: 'Accounting firms:', text: 'quoted per client roster' },
      { label: 'Organizations:', text: 'a city, a metro, a region or a whole state, for every kind of food business or just one' },
    ],
  },
  outcome: { heading: 'What you have at the end', text: 'The numbers behind the decision, side by side, before it reaches your payroll.' },
  where: {
    heading: 'Where',
    text: 'Remote, anywhere in the country. In person in the Austin metro area. In-person sessions outside Austin can be arranged by contacting me directly.',
  },
  button: { label: BOOK_LABEL, href: BOOKING_URL },
};

/** The Scenario Lab section, for links from other pages. */
export const SCENARIO_LAB_HREF = `/services#${scenarioLab.slug}`;

interface ServiceSection {
  service: Service;
  included: string[];
  /** The last included line, linked to the offer it adds. */
  addOn?: { label: string; href: string };
  outcome: string;
}

export const servicesPage: { header: { eyebrow: string; headline: string; headlineAccent: string; lede: string }; sections: ServiceSection[] } = {
  header: {
    eyebrow: 'Consulting Services',
    headline: 'Start with a diagnostic.',
    headlineAccent: 'Stay for the systems and partner value.',
    lede: 'Rob Bogatin works onsite and in person with Austin owner operators, in their first years open or getting ready to open. Scenario Lab reports are available remotely, anywhere in the country.',
  },
  sections: [
    {
      service: offer('01'),
      included: [
        'Review of your books, sales mix and last months of costs',
        'Batch and plate prime costing',
        'Labor, scheduling and prep assessment',
        'A written report with your real costs and a ranked list of improvements',
      ],
      outcome: "A clear picture of where your business stands and what to fix. Then, what's the best consulting partnership strategy that meets your needs and budget.",
    },
    {
      service: offer('02'),
      included: [
        'Recalculated books, sales mix and last quarter cost averages',
        'Batch and plate prime costing and cost to serve',
        'Labor, scheduling and prep assessment + strategy scenarios',
        'Operations, marketing and menu development review',
        'A basic review of your compensation model',
        'A detailed written report with a ranked list of improvements',
      ],
      addOn: { label: 'Add-on: a full Scenario Lab report', href: `#${scenarioLab.slug}` },
      outcome: "A precise picture of where your business stands and what to fix. Then, what's the best consulting partnership strategy that meets your needs and budget.",
    },
    {
      service: offer('03'),
      included: [
        'Monthly review, a P&L you can read and financials you can understand',
        'Costing and pricing kept current as suppliers and menus change',
        'Labor, scheduling, hiring and HR systems',
        'Quality control and written SOPs the crew follows',
        'Austin organics diversion kept on record in Muse Kitchen, with the annual plan ready to file',
        "Month one starts from your last month's POS, accounting and payroll reports, imported into Muse Kitchen",
        'Monthly advisory or weekly embedded cadence',
      ],
      outcome: 'A partner that delivers serious results in the first three months. A roadmap to phase me out, so you can own every aspect of running your business.',
    },
    {
      service: offer('04'),
      included: [
        'Chart of accounts built around how the business runs',
        'Costing model, opening budget and first-year forecast',
        'Staffing plan, compensation model, roles and onboarding',
        'Core SOPs for prep, service and closing',
        'Formation, licensing, permits and the organics diversion program the City requires',
      ],
      outcome: 'A complete build and launch plan working backwards from Opening Day.',
    },
    {
      service: offer('05'),
      included: [
        'Production planning and batch scaling',
        'Wholesale and CPG pricing built from true costs',
        'Co-packer selection, agreements and time studies',
        'Second-unit or commissary planning and forecasts',
      ],
      outcome: 'Clear numbers and a solid growth plan to navigate taking your business to the next level.',
    },
  ],
};

/** Software and terms: the two apps, what each offer comes with, and the terms. */
export const software: SoftwareAndTermsContent = {
  eyebrow: 'Software Tools and Service Terms',
  heading: 'Three decades of experience on top of cutting-edge food business software.',
  lead: 'Every engagement comes with my expertise and focused attention on your business success. Retainers include use of the two software applications I built myself for food businesses just like yours: Muse Kitchen and CompTable.',
  apps: [
    {
      name: 'Muse Kitchen',
      line: 'Runs production and the back office, beside your front-of-house POS',
      covers: [
        'Restaurant and Batch Kitchen modes: covers and plates, or meals and portions',
        'Recipes, prep and production planning, with as many forecasts as you need',
        'Plate and batch costing from real prices paid, with margins by channel',
        'Receipts and supplier bills by camera, approved into CPA-grade books for every location',
        'Austin URO organics compliance: hauler invoices, containers, signage, the training log and the annual plan',
        'Starts from your POS and accounting software reports; your POS stays for the front of house',
        'Local Pulse, a peer-to-peer intelligence network: your locked month beside kitchens like yours. Comparisons open as local groups form.',
      ],
      price: 'List price $250/month',
      emberBadge: true,
      screenshot: { src: '/images/consulting/software/muse-kitchen-admin-dashboard.webp', alt: 'The Muse Kitchen admin dashboard: financials, cold chain, supply chain, sustainability, people and sales on one page', width: 1200, height: 640 },
    },
    {
      name: 'CompTable',
      line: 'Compensation modeling and compliance for hospitality: payroll cost, take-home pay and the FOH/BOH gap, side by side',
      covers: [
        'Maximize profit and offer living wages and staff benefits',
        'Payroll liabilities, staff income and FOH/BOH disparity',
        'Compliance rules that cite the statute and the dollar impact',
        'Take-home pay for every employee, with filing status and local income tax',
        'Roster and weekly schedule, published to staff on their own link',
        'Local Pulse, a peer-to-peer intelligence network: your wages and payroll beside operators like you. Comparisons open as local groups form.',
      ],
      price: 'Get started free',
      href: 'https://getcomptable.com',
      logo: { src: '/brand/comptable/comptable-name-logo.webp', alt: 'CompTable', width: 800, height: 175 },
      overlay: { src: '/brand/comptable/comptable-name-logo.webp', alt: '', width: 800, height: 175 },
      screenshot: { src: '/images/consulting/software/comptable-engine.webp', alt: 'CompTable: building a compensation model, with the live preview against the traditional baseline and a compliance finding', width: 863, height: 507 },
    },
  ],
  matrix: {
    heading: 'What each service comes with',
    rows: [
      { numeral: '01', form: 'Fixed fee, about two weeks', museKitchen: false, compTable: false, minimum: '—' },
      { numeral: '02', form: 'Starting at $2,500, two to four weeks', museKitchen: false, compTable: false, minimum: '—' },
      { numeral: '03', form: 'Monthly retainer (monthly or weekly)', museKitchen: true, compTable: true, minimum: 'Three months' },
      { numeral: '04', form: 'Fixed-fee project (weekly)', museKitchen: true, compTable: true, minimum: 'Three months' },
      { numeral: '05', form: 'Project or retainer (monthly or weekly)', museKitchen: true, compTable: true, minimum: 'Three months' },
    ],
  },
  terms: {
    heading: 'The terms',
    items: [
      { label: 'Minimum', text: `Retainers (${offer('03').name}, ${offer('04').name}, ${offer('05').name}) run three months minimum, billed monthly in advance.` },
      {
        label: 'Software included',
        text: 'While a retainer is active, Muse Kitchen (list price $250/month) and CompTable (get started free) are included free for three months.',
      },
      { label: 'Month one', text: 'Rob sets the business up on both platforms and trains the staff who use them, so you run the software alongside him for at least two months.' },
      { label: 'The end', text: 'The engagement ends with you running the business on your own system.' },
      { label: 'After', text: 'Keep Rob on a monthly Sustain retainer and receive an active-client subscription discount of 50%.' },
      { label: 'Outside an engagement', text: 'Subscriptions on their own are at regular rates. The Diagnostic and single projects are billed at consulting rates, with no software.' },
    ],
  },
};
