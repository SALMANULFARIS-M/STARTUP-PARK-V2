import { ImpactMetric } from '../models/impact.model';

/**
 * PENDING VERIFICATION: these three figures are pre-existing site
 * content, not sourced from either the older brochure or the latest
 * official PDF. They must be confirmed with Startup Park before being
 * presented as achieved results — hence `verified: false` on all of them.
 */
export const CURRENT_IMPACT: ImpactMetric[] = [
  {
    id: 'startups-supported',
    label: 'Startups supported',
    value: '200+',
    verified: false,
    note: 'PENDING VERIFICATION — not sourced from the official PDF or brochure. Confirm before publishing.',
  },
  {
    id: 'funding-accessed',
    label: 'Funding accessed',
    value: '₹600 Cr+',
    verified: false,
    note: 'PENDING VERIFICATION — not sourced from the official PDF or brochure. Confirm before publishing.',
  },
  {
    id: 'jobs-created',
    label: 'Jobs created',
    value: '10,000+',
    verified: false,
    note: 'PENDING VERIFICATION — not sourced from the official PDF or brochure. Confirm before publishing.',
  },
];

/**
 * No 2030 or future numeric targets appear anywhere in the supplied
 * content. Left empty rather than inventing figures — populate only
 * once official targets are supplied.
 */
export const FUTURE_GOALS: ImpactMetric[] = [];
