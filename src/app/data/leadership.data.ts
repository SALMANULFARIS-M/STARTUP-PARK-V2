import { LeadershipProfile } from '../models/leadership.model';

/**
 * Verbatim from the official Startup Park content PDF.
 * The Startup Park CEO entry has an unresolved name-spelling
 * inconsistency in the source document — do not silently pick one
 * spelling. See `verificationNote`.
 */
export const LEADERSHIP: LeadershipProfile[] = [
  {
    id: 'shafi-shoukath',
    name: 'Mr. Shafi Shoukath',
    title: 'Chairman, World of IQ',
    verified: true,
    quote:
      'Our vision is to build ecosystems that create opportunities not only for entrepreneurs, but for the communities and economies around them.',
    message:
      'World of IQ has been built with a global vision of creating platforms that connect entrepreneurship, innovation, infrastructure and opportunity across markets. As we expand our presence across India, our objective is to bring this ecosystem model to regions that have the ambition and potential to become the next major centres of entrepreneurship and innovation.\n\nEvery state has its own strengths, talent, industries and aspirations. Our approach is to build an ecosystem that is aligned with the priorities, strengths and development vision of each region.\n\nWe see our collaboration with state governments as a long-term partnership. Through Startup Park, we aim to contribute towards entrepreneurship development, startup creation, employment generation, innovation, investment attraction and stronger industry government academic collaboration.\n\nWe believe that when private enterprise and visionary governments work together, the impact can extend far beyond a single project. It can create a platform for thousands of entrepreneurs and businesses to participate in the region\'s economic growth.\n\nOur vision is to build this partnership city by city, state by state, and ultimately create a connected entrepreneurial ecosystem across India.',
  },
  {
    id: 'amar-dixit',
    name: 'Mr. Amar Dixit',
    title: 'CEO – WOI, India',
    verified: true,
    quote:
      'The next phase of India\'s growth will be driven by strong regional ecosystems that enable local talent to build businesses for the world.',
    message:
      'India\'s entrepreneurial potential is not limited to a few metropolitan cities. Across the country, we are witnessing exceptional talent, innovative ideas, emerging businesses and a growing aspiration among young people to become entrepreneurs.\n\nOur objective through the expansion of Startup Park is to create accessible, integrated and scalable startup ecosystems in multiple regions of India, working alongside state governments and local stakeholders.\n\nStartup Park will be designed to support the specific requirements of its region bringing together entrepreneurs, investors, corporates, educational institutions, mentors, technology providers and government initiatives within a common platform.\n\nWe believe this can create meaningful outcomes for governments, including employment generation, entrepreneurship development, investment attraction, MSME growth, innovation, skill development and stronger industry connections.\n\nOur intention is to establish long term strategic partnerships with state governments where Startup Park can complement existing government initiatives and become an additional platform for delivering measurable outcomes for the local entrepreneurial ecosystem.\n\nWe look forward to partnering with forward-thinking governments to build the next generation of entrepreneurial cities across India.',
  },
  {
    id: 'startup-park-ceo',
    name: 'ArunDas Janardhanan',
    title: 'CEO – Startup Park',
    verified: false,
    verificationNote:
      'The source PDF uses two different spellings for this person: "ArunDas Janardhanan" (title/byline usage) and "Arundas Janathan" (message sign-off). This is PENDING VERIFICATION — confirm the correct spelling with the client before production publication. Do not silently resolve.',
    quote:
      'Our ambition is simple: wherever there is entrepreneurial potential, there should be an ecosystem capable of helping it grow.',
    message:
      'Startup Park is being developed as a scalable ecosystem model that brings together the infrastructure, services, networks and opportunities required by entrepreneurs and growing businesses.\n\nAs we expand into new cities and states, our focus will be on working closely with the respective governments to understand their priorities and build a region-specific Startup Park model that contributes directly to the local economy.\n\nOur proposed ecosystem can bring together startups, MSMEs, investors, corporates, educational institutions, mentors, service providers and innovation communities creating a common platform for collaboration and growth.\n\nFor the local government, this represents an opportunity to strengthen the region\'s entrepreneurial infrastructure while supporting key priorities such as employment generation, youth entrepreneurship, startup development, innovation, investment opportunities and industry engagement.\n\nWe also see Startup Park as a bridge between local talent and national and global opportunities. By connecting entrepreneurs to investors, markets, corporates and knowledge networks, we can help businesses originating in the region scale beyond geographical boundaries.\n\nWe are not looking at expansion simply as the creation of another physical facility. We are looking at building long-term economic ecosystems in partnership with governments and local stakeholders.\n\nOur goal is to work together with each state and city to create an ecosystem that reflects its identity, strengthens its entrepreneurial potential and contributes meaningfully to its future growth.\n\nTogether, we can turn local potential into scalable opportunity.',
  },
];
