export interface EcosystemParticipant {
  id: string;
  name: string;
  group: 'Founder-facing' | 'Capital & Growth' | 'Institutional & Government' | 'Innovation & Global';
  description: string;
}

/**
 * Descriptions closely paraphrase the official PDF's own language about
 * how Startup Park connects these groups (Chairman/CEO messages and the
 * "About Startup Park" section) — not invented claims.
 */
export const ECOSYSTEM_PARTICIPANTS: EcosystemParticipant[] = [
  {
    id: 'entrepreneurs',
    name: 'Entrepreneurs',
    group: 'Founder-facing',
    description: 'The people the entire ecosystem is designed around — moving from early idea to scalable business.',
  },
  {
    id: 'startups',
    name: 'Startups',
    group: 'Founder-facing',
    description: 'Growing ventures given workspace, programs and community to build with ambition and scale with confidence.',
  },
  {
    id: 'mentors',
    name: 'Mentors',
    group: 'Founder-facing',
    description: 'Experienced operators and industry voices connected directly to founders navigating the journey.',
  },
  {
    id: 'investors',
    name: 'Investors',
    group: 'Capital & Growth',
    description: 'Investors, venture capitalists and angel networks connected to ambitious startups for meaningful funding conversations.',
  },
  {
    id: 'corporates',
    name: 'Corporates',
    group: 'Capital & Growth',
    description: 'Corporate partners brought into the ecosystem for collaboration, partnership and market access.',
  },
  {
    id: 'msmes',
    name: 'MSMEs',
    group: 'Capital & Growth',
    description: 'Micro, small and medium enterprises supported alongside startups within the same regional ecosystem.',
  },
  {
    id: 'institutions',
    name: 'Institutions',
    group: 'Institutional & Government',
    description: 'Educational and industry institutions connected into the platform for collaboration and talent development.',
  },
  {
    id: 'government',
    name: 'Government',
    group: 'Institutional & Government',
    description: 'State governments and public agencies in long-term partnership with Startup Park to deliver entrepreneurship, employment and investment outcomes.',
  },
  {
    id: 'industry',
    name: 'Industry',
    group: 'Institutional & Government',
    description: 'Industry engagement that strengthens regional entrepreneurial infrastructure and stronger industry connections.',
  },
  {
    id: 'technology-providers',
    name: 'Technology Providers',
    group: 'Innovation & Global',
    description: 'Technology partners providing the infrastructure and tools founders need to build and scale.',
  },
  {
    id: 'innovation-communities',
    name: 'Innovation Communities',
    group: 'Innovation & Global',
    description: 'Innovation-focused communities that encourage experimentation and knowledge-sharing across the ecosystem.',
  },
  {
    id: 'global-networks',
    name: 'Global Networks & Strategic Partners',
    group: 'Innovation & Global',
    description: 'International ecosystem partners and strategic partners that help businesses originating in the region scale beyond geographical boundaries.',
  },
];
