import { Facility } from '../models/facility.model';

/**
 * Descriptions are verbatim from the official Startup Park content PDF.
 * The PDF lists "Podcast Studio" twice with two different descriptions,
 * and lists "Wellness Centre" and "Wellness & Meditation Zone" as
 * near-duplicates. Both are preserved as-is (not merged or dropped) and
 * flagged `needsConsolidation` for later editorial review.
 *
 * `cluster` (WORK/BUILD/CONNECT/LEARN/CREATE/LIVE) is our own editorial
 * grouping for content architecture — not a PDF category.
 */
export const FACILITIES: Facility[] = [
  {
    id: 'startup-workspace',
    name: 'Startup Workspace',
    cluster: 'work',
    description:
      'The daily engine for founders: flexible shared desks, private cabins, high-speed internet, and team-friendly zones that foster daily collaboration and close proximity to mentors, investors, and peers.',
  },
  {
    id: 'investor-lounge',
    name: 'Investor Lounge',
    cluster: 'work',
    description:
      'A premium, relaxed setting for funding conversations, mentor meetings, and partnership discussions, designed to build long-term investor relationships.',
  },
  {
    id: 'board-rooms',
    name: 'Board Rooms',
    cluster: 'work',
    description:
      'Professional decision spaces for client pitches, investor reviews, strategy meetings, and leadership sessions, with presentation support and a focused environment.',
  },
  {
    id: 'innovation-labs',
    name: 'Innovation Labs',
    cluster: 'build',
    description:
      'Hands-on spaces for prototyping, testing, design thinking, and product development to accelerate concepts into proofs of concept.',
  },
  {
    id: 'ai-infrastructure',
    name: 'AI Infrastructure',
    cluster: 'build',
    description:
      'Access to next-generation technology and AI-enabled resources built to support innovation and accelerate startup capabilities. Empowering founders to experiment, develop, and scale solutions for an increasingly intelligent digital economy.',
  },
  {
    id: 'green-studios',
    name: 'Green Studios',
    cluster: 'build',
    description:
      'Purpose-built spaces supporting startups working at the intersection of innovation, sustainability, and responsible growth. A platform for developing solutions that create economic value while contributing to a more sustainable future.',
  },
  {
    id: 'event-training-centre',
    name: 'Event & Training Centre',
    cluster: 'connect',
    description:
      'A community stage for workshops, bootcamps, pitch days, panel discussions, and product launches that build skills, visibility, and networks.',
  },
  {
    id: 'event-space',
    name: 'Event Space',
    cluster: 'connect',
    description:
      'A versatile platform for conferences, workshops, meetups, product showcases, and entrepreneurial gatherings. Designed to bring communities together, amplify ideas, and create experiences that inspire collaboration.',
  },
  {
    id: 'networking-areas',
    name: 'Networking Areas',
    cluster: 'connect',
    description:
      'Purpose-built spaces where founders, professionals, investors, and innovators can meet beyond formal business settings. Exchange ideas, discover synergies, and build relationships that can evolve into meaningful opportunities.',
  },
  {
    id: 'investor-studio',
    name: 'Investor Studio',
    cluster: 'connect',
    description:
      'A focused ecosystem designed to bring ambitious startups closer to investors, venture capitalists, and angel networks. Create opportunities for meaningful conversations, strategic connections, and potential access to capital.',
  },
  {
    id: 'global-connect-lounge',
    name: 'Global Connect Lounge',
    cluster: 'connect',
    description:
      'A dedicated environment for connecting local founders with global entrepreneurs, businesses, investors, and ecosystems. Expand your network beyond borders and unlock opportunities for international collaboration and growth.',
  },
  {
    id: 'startup-school',
    name: 'Startup School',
    cluster: 'learn',
    description:
      'A practical learning ecosystem designed to equip founders with the knowledge and capabilities to build resilient businesses. From strategy to execution, gain insights that translate directly into entrepreneurial action.',
  },
  {
    id: 'mentors-pool',
    name: 'Mentors Pool',
    cluster: 'learn',
    description:
      'Connect with experienced mentors who bring industry expertise, entrepreneurial wisdom, and practical perspectives. Receive meaningful guidance to navigate challenges, sharpen decisions, and accelerate your venture\'s growth.',
  },
  {
    id: 'pitch-studio',
    name: 'Pitch Studio',
    cluster: 'learn',
    description:
      'A dedicated space to refine your story, sharpen your proposition, and present your venture with confidence. Prepare, practice, and perfect your pitch before stepping into conversations with investors and stakeholders.',
  },
  {
    id: 'library-resource-center',
    name: 'Library & Resource Center',
    cluster: 'learn',
    description:
      'A curated knowledge environment providing access to resources that support continuous learning and informed decision-making. Explore ideas, research, and industry knowledge to strengthen your entrepreneurial journey and perspective.',
  },
  {
    id: 'podcast-studio-1',
    name: 'Podcast Studio',
    cluster: 'create',
    description:
      'A production-ready space for founder interviews, brand stories, product announcements, and social content, enabling in-house storytelling.',
    needsConsolidation: true,
    consolidationNote:
      'The PDF lists "Podcast Studio" twice with two different descriptions (this entry and podcast-studio-2). Preserved as supplied — flagged for editorial consolidation before final design.',
  },
  {
    id: 'podcast-studio-2',
    name: 'Podcast Studio',
    cluster: 'create',
    description:
      'A professional space for founders and thought leaders to share their stories, insights, experiences, and perspectives. Turn entrepreneurial journeys into conversations that inspire, educate, and connect with a wider audience.',
    needsConsolidation: true,
    consolidationNote:
      'The PDF lists "Podcast Studio" twice with two different descriptions (this entry and podcast-studio-1). Preserved as supplied — flagged for editorial consolidation before final design.',
  },
  {
    id: 'startup-cafe',
    name: 'Startup Café',
    cluster: 'live',
    description:
      'The informal energy zone for coffee meetings, casual networking, and spontaneous collaborations that often spark new ideas.',
  },
  {
    id: 'coffee-shops',
    name: 'Coffee Shops',
    cluster: 'live',
    description:
      'Informal meeting spaces where conversations flow naturally over coffee and ideas take shape. Designed for spontaneous connections, meaningful discussions, and the everyday exchange of entrepreneurial energy.',
    needsConsolidation: true,
    consolidationNote:
      'Overlaps with "Startup Café" — both describe informal coffee/networking spaces. Preserved as supplied — flagged for editorial consolidation before final design.',
  },
  {
    id: 'wellness-centre',
    name: 'Wellness Centre',
    cluster: 'live',
    description:
      'Supports mental and physical well-being with yoga, meditation, stress management, and recovery spaces to sustain founder performance.',
    needsConsolidation: true,
    consolidationNote:
      'Overlaps with "Wellness & Meditation Zone" (wellness-meditation-zone). Preserved as supplied — flagged for editorial consolidation before final design.',
  },
  {
    id: 'wellness-meditation-zone',
    name: 'Wellness & Meditation Zone',
    cluster: 'live',
    description:
      'A dedicated space for founders and teams to pause, recharge, and maintain balance amid the demands of entrepreneurship. Encouraging mindfulness, mental well-being, and a healthier approach to building high-performance ventures.',
    needsConsolidation: true,
    consolidationNote:
      'Overlaps with "Wellness Centre" (wellness-centre). Preserved as supplied — flagged for editorial consolidation before final design.',
  },
  {
    id: 'food-court',
    name: 'Food Court',
    cluster: 'live',
    description:
      'A vibrant dining destination offering diverse culinary choices for founders, teams, visitors, and the wider community. Designed to make everyday work more convenient while creating another natural setting for connection and interaction.',
  },
];

export const SPACE_CLUSTERS: { id: Facility['cluster']; label: string; description: string }[] = [
  { id: 'work', label: 'Work', description: 'Where daily founder work happens.' },
  { id: 'build', label: 'Build', description: 'Where ideas become prototypes and products.' },
  { id: 'connect', label: 'Connect', description: 'Where founders meet investors, partners and each other.' },
  { id: 'learn', label: 'Learn', description: 'Where founders build knowledge and sharpen their pitch.' },
  { id: 'create', label: 'Create', description: 'Where founder stories get made.' },
  { id: 'live', label: 'Live', description: 'Where the everyday rhythm of the park happens.' },
];
