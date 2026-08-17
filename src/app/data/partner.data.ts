import { ExpansionModel } from '../models/partner.model';

/**
 * All six models, the minimum requirement, and the expansion vision
 * quote are verbatim from the official Startup Park content PDF's
 * "Startup Park Expansion Model" section. Do not invent additional
 * models or commercial terms.
 */
export const EXPANSION_MODELS: ExpansionModel[] = [
  {
    id: 'partnership',
    number: '01',
    title: 'Partnership',
    audience: 'Owners of operating business centres, malls and commercial complexes.',
    howItWorks:
      'The owner retains the asset and all tenant contracts. Startup Park is appointed as manager and takes responsibility for branding, tenant curation, ecosystem programming, marketing and community operations. Current occupancy and revenue are recorded as a baseline. Startup Park earns a monthly management fee plus a share of revenue generated above that baseline.',
    term: 'Management agreement, 3–5 years.',
  },
  {
    id: 'master-lease',
    number: '02',
    title: 'Master Lease',
    audience: 'Property owners seeking assured returns without operational involvement.',
    howItWorks:
      'Startup Park leases the entire premises on a long-term basis, invests in design and fitout, and operates the complete facility. The owner receives fixed monthly rent with agreed escalation and has no operational responsibility. Startup Park retains all revenue from members, tenants, events and services.',
    term: '10 years, with a defined rent-free fitout period.',
  },
  {
    id: 'public-private-partnership',
    number: '03',
    title: 'Public-Private Partnership',
    audience: 'State agencies, industrial development corporations and urban bodies.',
    howItWorks:
      'Land is allotted by the public partner on a long-term concession. Startup Park designs, finances, builds and operates the facility through a dedicated project company, against agreed commitments on enterprises created, jobs generated and investment attracted. A defined portion of built-up area is developed as commercial space to sustain the incubation component.',
    term: 'Long-term concession with performance milestones and periodic reporting.',
  },
  {
    id: 'joint-venture',
    number: '04',
    title: 'Joint Venture',
    audience: 'Landowners with developable land.',
    howItWorks:
      'The landowner contributes land; Startup Park contributes master planning, development management, capital partners, brand, operations and complete sales and marketing of the developed inventory. Returns are shared through revenue share, area share, or equity in a project company, as agreed between the parties.',
    term: 'Project duration, followed by long-term operations.',
  },
  {
    id: 'franchise',
    number: '05',
    title: 'Franchise',
    audience: 'Regional operators, business groups and entrepreneurs in new cities.',
    howItWorks:
      'The franchise partner provides space and capital and operates locally under the Startup Park brand. Startup Park provides the brand licence, operating playbook, technology platform, team training, and access to its national investor, mentor and startup network. Startup Park earns a one-time franchise fee and an ongoing royalty on revenue. Territory rights are defined and protected.',
    term: 'Renewable franchise agreement.',
  },
  {
    id: 'space-revival',
    number: '06',
    title: 'Space Revival',
    audience: 'Owners of vacant or underperforming commercial and industrial property.',
    howItWorks:
      'Startup Park takes over the property and converts it into an operating innovation campus through adaptive reuse — design, fitout, repositioning and tenanting. Commercials are graded: nominal rent during the revival period, moving to revenue share as occupancy stabilises.',
    term: 'Long-term lease or operating agreement.',
  },
];

/** Verbatim from the PDF. Flagged for business verification before production. */
export const MINIMUM_REQUIREMENT = {
  text: 'All full-format Startup Parks require a minimum of 1,00,000 sq ft of built-up space or equivalent developable land.',
  verificationNote:
    'PENDING VERIFICATION — confirm this figure with the business team before production publication.',
};

/** From the Chairman's message (Shafi Shoukath) in the PDF. */
export const EXPANSION_VISION_QUOTE =
  'Our vision is to build this partnership city by city, state by state, and ultimately create a connected entrepreneurial ecosystem across India.';

/** Condensed from the PDF's Chairman/CEO messages — why partner with Startup Park. */
export const WHY_PARTNER: string[] = [
  'A long-term partnership model, not a one-off project — built city by city, state by state.',
  'Startup Park designs, finances, builds and operates, bringing brand, ecosystem programming and a national investor/mentor/startup network to the partnership.',
  'A region-specific model built around each partner\'s priorities, strengths and development vision, not a copy-paste template.',
];
