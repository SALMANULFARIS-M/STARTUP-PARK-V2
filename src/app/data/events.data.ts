import { EventItem } from '../models/event.model';

/**
 * No real events were supplied in either the brochure or the latest PDF.
 * All entries below are clearly labeled SAMPLE placeholder content so
 * the page structure can be judged — they are not real Startup Park
 * events and must not be published as-is. Replace with real content
 * (or wire to an API/CMS) before production.
 */
export const EVENTS: EventItem[] = [
  {
    id: 'sample-founder-pitch-day',
    title: 'Sample: Founder Pitch Day',
    category: 'pitch-day',
    summary: 'Placeholder listing for a pitch-day format — replace with a real scheduled event.',
    status: 'sample',
  },
  {
    id: 'sample-mvp-bootcamp',
    title: 'Sample: MVP Bootcamp',
    category: 'bootcamp',
    summary: 'Placeholder listing for a hands-on build bootcamp — replace with a real scheduled event.',
    status: 'sample',
  },
  {
    id: 'sample-investor-panel',
    title: 'Sample: Investor Panel Discussion',
    category: 'panel',
    summary: 'Placeholder listing for an investor panel format — replace with a real scheduled event.',
    status: 'sample',
  },
  {
    id: 'sample-product-launch',
    title: 'Sample: Founder Product Launch',
    category: 'product-launch',
    summary: 'Placeholder listing for a product launch showcase — replace with a real scheduled event.',
    status: 'sample',
  },
  {
    id: 'sample-community-meetup',
    title: 'Sample: Community Meetup',
    category: 'community',
    summary: 'Placeholder listing for an informal community gathering — replace with a real scheduled event.',
    status: 'sample',
  },
];
