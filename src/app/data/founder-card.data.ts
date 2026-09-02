import {
  FounderComparisonRow,
  FounderFacility,
  FounderFaq,
  FounderPlan,
  FounderStorySlot,
} from '../models/founder-card.model';

/* ============================================================================
 *  FOUNDER CARD — SINGLE SOURCE OF TRUTH
 * ============================================================================
 *  Content here follows the management-approved
 *  "Founder Card — Website Launch Proposal" (Startup Park Bengaluru LLP).
 *
 *  Nothing in the UI is hard-coded — every section renders from this file.
 *
 *  To update:
 *    - Prices     -> `price` on each plan in FOUNDER_PLANS
 *    - Images     -> FOUNDER_CARD_IMAGES (all image paths live there)
 *    - Benefits   -> `highlights` / `benefits` on each plan
 *    - Comparison -> FOUNDER_COMPARISON
 *    - FAQ        -> FOUNDER_FAQS
 *
 *  PENDING MANAGEMENT APPROVAL (proposal §4, §11):
 *  usage allowances, booking limits, mentor-session frequency, event
 *  inclusions, discount percentages, renewal / cancellation / refund policy
 *  and eligibility/KYC. Wording below deliberately keeps those conditional —
 *  do not convert them into guaranteed or unlimited benefits.
 * ==========================================================================*/

/**
 * TEMPORARY PLACEHOLDER IMAGES — every image the Founder Card page uses is
 * listed here and nowhere else. Drop the final files into `/public` and change
 * these values to e.g. '/founder-card-premium.png'.
 */
export const FOUNDER_CARD_IMAGES = {
  hero: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80',
  planAccess:
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80',
  planGrowth:
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
  planPremium:
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=80',
  coworking:
    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80',
  pitchStudio:
    'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=80',
  podcastStudio:
    'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1000&q=80',
  investorLounge:
    'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1000&q=80',
  commonSpaces:
    'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=80',
  library:
    'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=80',
  miniTheatre:
    'https://images.unsplash.com/photo-1503428593586-e225b39bddfe?auto=format&fit=crop&w=1000&q=80',
  community:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
  storyOne:
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
  storyTwo:
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
  storyThree:
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
};

/** Footnote for every benefit carrying an unapproved allowance or limit. */
export const FOUNDER_CARD_FOOTNOTE =
  '* Usage allowances, booking limits, discounts and membership conditions will be confirmed by Startup Park before launch.';

/** Hero — proposal §6 / §12. */
export const FOUNDER_HERO = {
  eyebrow: 'Startup Park Founder Card',
  title: 'BECOME A STARTUP PARK FOUNDER',
  tagline: 'More access. More connections. More momentum.',
  paragraph:
    'Your startup deserves more than a workspace. Join a founder ecosystem where you can work, connect, learn, get mentorship, prepare your pitch, meet investors and grow.',
  primaryCta: 'JOIN NOW',
  secondaryCta: 'VIEW PLANS',
  image: FOUNDER_CARD_IMAGES.hero,
  imageAlt: 'Founders working inside the Startup Park ecosystem',
};

/** Why Founder Card — proposal §6 ("Work • Connect • Learn • Mentorship • Pitch • Investor Access • Visibility"). */
export const FOUNDER_VALUES = {
  heading: 'WHY FOUNDER CARD?',
  lead:
    'Founder Card is an access-led monthly membership, not just a physical card. One membership connects you to the infrastructure, community, learning, mentorship, pitch support and ecosystem opportunities of Startup Park.',
  items: [
    {
      icon: 'Briefcase',
      title: 'Work',
      text: 'Coworking, common spaces and the atrium as your base inside the ecosystem.',
    },
    {
      icon: 'Users',
      title: 'Connect',
      text: 'Founder community access, ecosystem events and peer connections.',
    },
    {
      icon: 'BookOpen',
      title: 'Learn',
      text: 'Founder workshops, sessions and library resources.',
    },
    {
      icon: 'UserCheck',
      title: 'Mentorship',
      text: 'Mentor sessions, subject to availability and booking.',
    },
    {
      icon: 'Presentation',
      title: 'Pitch',
      text: 'Pitch deck review and Pitch Studio access to sharpen your story.',
    },
    {
      icon: 'TrendingUp',
      title: 'Investor Access',
      text: 'Investor Connect access — introductions through Startup Park programmes.',
    },
    {
      icon: 'Megaphone',
      title: 'Visibility',
      text: 'Startup showcase opportunities and founder recognition.',
    },
  ],
};

/* ---------------------------------------------------------------------------
 *  THE THREE MONTHLY PLANS — proposal §3, §4, §5.
 *  Order here is the order rendered on the page.
 *  Every plan is a RECURRING MONTHLY membership.
 * -------------------------------------------------------------------------*/
export const FOUNDER_PLANS: FounderPlan[] = [
  {
    id: 'founder-access',
    name: 'Founder Access',
    price: 5000,
    currency: '₹',
    billingPeriod: 'month',
    positioning: 'Entry-level founder ecosystem membership',
    idealFor: 'Early-stage founders and entrepreneurs',
    description:
      'Get into the Startup Park founder ecosystem. Connect with founders, attend selected programmes, learn from experts and access essential founder resources.',
    badge: '',
    featured: false,
    ctaLabel: 'JOIN NOW',
    image: FOUNDER_CARD_IMAGES.planAccess,
    imageAlt: 'Founder Access membership',
    highlights: [
      'Digital Founder ID',
      'Standard Physical Founder Card',
      'Founder Community Access',
      'FREE Common Space / Atrium access',
      'Selected Founder Events and Workshops',
      'Mentor Sessions — subject to availability',
      'Selected Investor Connect access',
    ],
    benefits: [
      'Digital Founder ID',
      'Standard Physical Founder Card',
      'Founder Community Access',
      'Coworking Space — member access / allowance*',
      'FREE Common Space / Atrium access',
      'Selected Founder Events',
      'Selected Founder Workshops',
      'Mentor Sessions — subject to availability',
      'Selected Investor Connect access',
      'Basic Pitch Deck Review',
      'Pitch Studio — member booking',
      'FREE Library Resources',
      'Mini Theatre — approved programmes',
      'Selected Startup Showcase opportunities',
      'Digital certificate recognition',
    ],
  },
  {
    id: 'founder-growth',
    name: 'Founder Growth',
    price: 14999,
    currency: '₹',
    billingPeriod: 'month',
    positioning: 'Growth-focused founder membership',
    idealFor: 'Active founders needing workspace, mentoring and ecosystem access',
    description:
      'Build faster with stronger access to workspace, founder events, mentorship, investor connections, pitch support and startup services.',
    badge: 'MOST POPULAR',
    featured: false,
    ctaLabel: 'JOIN NOW',
    image: FOUNDER_CARD_IMAGES.planGrowth,
    imageAlt: 'Founder Growth membership',
    highlights: [
      'Premium Physical Founder Card',
      'Priority Founder Community Access',
      'Coworking Space — FREE / allowance*',
      'Priority / selected Founder Events',
      'Priority mentor booking',
      'Investor Connect access',
      'FREE / priority Pitch Studio access',
    ],
    benefits: [
      'Digital Founder ID',
      'Premium Physical Founder Card',
      'Priority Founder Community Access',
      'Coworking Space — FREE / allowance*',
      'FREE Common Space / Atrium access',
      'Founder Events — priority / selected',
      'Founder Workshops — access / priority',
      'Priority mentor booking',
      'Investor Connect access',
      'Basic / enhanced Pitch Deck Review',
      'Pitch Studio — FREE / priority',
      'Podcast Studio, Meeting & Conference Rooms — 5% member rate*',
      'FREE Library Resources',
      'Mini Theatre — approved programmes',
      'Virtual Office, Legal & Compliance, Branding support — 5% member rate*',
      'Selected Startup Showcase opportunities',
      'Founder recognition',
    ],
  },
  {
    id: 'founder-premium',
    name: 'Founder Premium',
    price: 24999,
    currency: '₹',
    billingPeriod: 'month',
    positioning: 'Premium founder membership',
    idealFor: 'Founders seeking priority access, workspace and premium support',
    description:
      'Get the highest level of founder access with priority community engagement, workspace, mentorship, investor connections, pitch support and premium founder services.',
    badge: 'PREMIUM',
    featured: true,
    ctaLabel: 'JOIN NOW',
    image: FOUNDER_CARD_IMAGES.planPremium,
    imageAlt: 'Founder Premium membership',
    highlights: [
      'Premium Physical Founder Card',
      'Priority Founder Community Access',
      'Coworking Space — FREE / allowance*',
      'Priority Founder Events and Workshops',
      'Priority Investor Connect access',
      'Detailed Pitch Deck Review + feedback',
      'Premium Founder recognition',
    ],
    benefits: [
      'Digital Founder ID',
      'Premium Physical Founder Card',
      'Priority Founder Community Access',
      'Coworking Space — FREE / allowance*',
      'FREE Common Space / Atrium access',
      'Priority access to Founder Events',
      'Priority access to Founder Workshops',
      'Priority mentor booking',
      'Priority Investor Connect access',
      'Detailed Pitch Deck Review + feedback',
      'Pitch Studio — FREE / priority',
      'Podcast Studio, Meeting & Conference Rooms — 10% member rate*',
      'FREE Library Resources',
      'Mini Theatre — priority for approved programmes',
      'Virtual Office, Legal & Compliance, Branding support — 10% member rate*',
      'Priority Startup Showcase opportunities',
      'Premium Founder recognition',
    ],
  },
];

/* ---------------------------------------------------------------------------
 *  FULL COMPARISON — proposal §4, reproduced row for row.
 *  `values` is keyed by plan id. `true` renders as a check icon.
 * -------------------------------------------------------------------------*/
export const FOUNDER_COMPARISON: FounderComparisonRow[] = [
  {
    label: 'Digital Founder ID',
    values: {
      'founder-access': true,
      'founder-growth': true,
      'founder-premium': true,
    },
  },
  {
    label: 'Physical Founder Card',
    values: {
      'founder-access': 'Standard',
      'founder-growth': 'Premium',
      'founder-premium': 'Premium',
    },
  },
  {
    label: 'Founder Community Access',
    values: {
      'founder-access': 'Access',
      'founder-growth': 'Priority Access',
      'founder-premium': 'Priority Access',
    },
  },
  {
    label: 'Coworking Space',
    values: {
      'founder-access': 'Member access / allowance*',
      'founder-growth': 'FREE / allowance*',
      'founder-premium': 'FREE / allowance*',
    },
  },
  {
    label: 'Common Space / Atrium',
    values: {
      'founder-access': 'FREE',
      'founder-growth': 'FREE',
      'founder-premium': 'FREE',
    },
  },
  {
    label: 'Founder Events',
    values: {
      'founder-access': 'Selected',
      'founder-growth': 'Priority / selected',
      'founder-premium': 'Priority access',
    },
  },
  {
    label: 'Founder Workshops',
    values: {
      'founder-access': 'Selected',
      'founder-growth': 'Access / priority',
      'founder-premium': 'Priority access',
    },
  },
  {
    label: 'Mentor Sessions',
    values: {
      'founder-access': 'Subject to availability',
      'founder-growth': 'Priority booking',
      'founder-premium': 'Priority booking',
    },
  },
  {
    label: 'Investor Connect',
    values: {
      'founder-access': 'Selected access',
      'founder-growth': 'Access',
      'founder-premium': 'Priority Access',
    },
  },
  {
    label: 'Pitch Deck Review',
    values: {
      'founder-access': 'Basic',
      'founder-growth': 'Basic / enhanced',
      'founder-premium': 'Detailed + feedback',
    },
  },
  {
    label: 'Pitch Studio',
    values: {
      'founder-access': 'Member booking',
      'founder-growth': 'FREE / priority',
      'founder-premium': 'FREE / priority',
    },
  },
  {
    label: 'Podcast Studio',
    values: {
      'founder-access': 'Member rate',
      'founder-growth': '5% member rate*',
      'founder-premium': '10% member rate*',
    },
  },
  {
    label: 'Meeting Room',
    values: {
      'founder-access': 'Member rate',
      'founder-growth': '5% member rate*',
      'founder-premium': '10% member rate*',
    },
  },
  {
    label: 'Conference Room',
    values: {
      'founder-access': 'Member rate',
      'founder-growth': '5% member rate*',
      'founder-premium': '10% member rate*',
    },
  },
  {
    label: 'Library Resources',
    values: {
      'founder-access': 'FREE',
      'founder-growth': 'FREE',
      'founder-premium': 'FREE',
    },
  },
  {
    label: 'Mini Theatre',
    values: {
      'founder-access': 'Approved programmes',
      'founder-growth': 'Approved programmes',
      'founder-premium': 'Priority for approved programmes',
    },
  },
  {
    label: 'Virtual Office',
    values: {
      'founder-access': 'Member rate',
      'founder-growth': '5% member rate*',
      'founder-premium': '10% member rate*',
    },
  },
  {
    label: 'Legal & Compliance',
    values: {
      'founder-access': 'Member rate',
      'founder-growth': '5% member rate*',
      'founder-premium': '10% member rate*',
    },
  },
  {
    label: 'Branding / Business Support',
    values: {
      'founder-access': 'Member rate',
      'founder-growth': '5% member rate*',
      'founder-premium': '10% member rate*',
    },
  },
  {
    label: 'Startup Showcase',
    values: {
      'founder-access': 'Selected opportunities',
      'founder-growth': 'Selected opportunities',
      'founder-premium': 'Priority opportunities',
    },
  },
  {
    label: 'Recognition',
    values: {
      'founder-access': 'Digital certificate',
      'founder-growth': 'Founder recognition',
      'founder-premium': 'Premium recognition',
    },
  },
];

/* ---------------------------------------------------------------------------
 *  INFRASTRUCTURE — proposal §6. Images are TEMPORARY PLACEHOLDERS.
 *  Descriptions deliberately avoid inventing facility specifications.
 * -------------------------------------------------------------------------*/
export const FOUNDER_FACILITIES: FounderFacility[] = [
  {
    title: 'Coworking Space',
    icon: 'Building2',
    text: 'Work from the founder ecosystem. Access and allowances vary by plan.',
    image: FOUNDER_CARD_IMAGES.coworking,
    imageAlt: 'Coworking space at Startup Park',
  },
  {
    title: 'Pitch Studio',
    icon: 'Presentation',
    text: 'Record and rehearse your pitch. Booking terms vary by plan.',
    image: FOUNDER_CARD_IMAGES.pitchStudio,
    imageAlt: 'Pitch Studio at Startup Park',
  },
  {
    title: 'Podcast Studio',
    icon: 'Radio',
    text: 'Build your founder voice and brand. Available at member rates.',
    image: FOUNDER_CARD_IMAGES.podcastStudio,
    imageAlt: 'Podcast Studio at Startup Park',
  },
  {
    title: 'Investor Lounge',
    icon: 'Handshake',
    text: 'The space where Investor Connect sessions and introductions happen.',
    image: FOUNDER_CARD_IMAGES.investorLounge,
    imageAlt: 'Investor Lounge at Startup Park',
  },
  {
    title: 'Common Spaces',
    icon: 'Coffee',
    text: 'The atrium and common areas — free for every Founder Card member.',
    image: FOUNDER_CARD_IMAGES.commonSpaces,
    imageAlt: 'Common spaces and atrium at Startup Park',
  },
  {
    title: 'Library',
    icon: 'Library',
    text: 'Founder and startup library resources — free for every plan.',
    image: FOUNDER_CARD_IMAGES.library,
    imageAlt: 'Library at Startup Park',
  },
  {
    title: 'Mini Theatre',
    icon: 'Film',
    text: 'Screenings, demo days and sessions for approved programmes.',
    image: FOUNDER_CARD_IMAGES.miniTheatre,
    imageAlt: 'Mini theatre at Startup Park',
  },
];

/* ---------------------------------------------------------------------------
 *  COMMUNITY / SOCIAL PROOF — proposal §6, §9.
 *  PLACEHOLDER SLOTS ONLY. No invented testimonials or founder quotes.
 *  Replace `placeholder` with real, attributable content before launch.
 * -------------------------------------------------------------------------*/
export const FOUNDER_COMMUNITY = {
  heading: 'FOUNDER COMMUNITY',
  lead:
    'Founder stories, mentor sessions, workshops and community events from inside the Startup Park ecosystem.',
  image: FOUNDER_CARD_IMAGES.community,
  imageAlt: 'Founders at a Startup Park community event',
  slots: [
    {
      kind: 'Founder story',
      placeholder: 'Founder story will be added here.',
      image: FOUNDER_CARD_IMAGES.storyOne,
      imageAlt: 'Placeholder image for a founder story',
    },
    {
      kind: 'Founder testimonial',
      placeholder: 'Founder testimonial will be added here.',
      image: FOUNDER_CARD_IMAGES.storyTwo,
      imageAlt: 'Placeholder image for a founder testimonial',
    },
    {
      kind: 'Workshop highlight',
      placeholder: 'Workshop highlight will be added here.',
      image: FOUNDER_CARD_IMAGES.storyThree,
      imageAlt: 'Placeholder image for a workshop highlight',
    },
  ] as FounderStorySlot[],
  /** Content themes to publish here later (proposal §9). */
  contentThemes: [
    'Founder success stories',
    'Mentor videos',
    'Investor insights',
    'Community event photos',
    'Workshop highlights',
    'Infrastructure walkthroughs',
    'Pitch-deck advice',
  ],
};

/** How it works — proposal §6 / §7. */
export const FOUNDER_STEPS = [
  { title: 'Choose Plan', text: 'Compare the three monthly memberships and pick your tier.' },
  { title: 'Apply', text: 'Share your founder and startup details.' },
  { title: 'Pay', text: 'Complete the monthly membership payment online.' },
  { title: 'Welcome', text: 'Receive your welcome communication from Startup Park.' },
  { title: 'Founder ID', text: 'Get your Digital Founder ID and physical Founder Card.' },
  { title: 'Activate Benefits', text: 'Start using community, events, workspace and ecosystem access.' },
];

/* ---------------------------------------------------------------------------
 *  FAQ — proposal §6, §11.
 *  Where management has NOT finalised a term, the answer says so rather than
 *  inventing one. Do not replace these with specific limits until approved.
 * -------------------------------------------------------------------------*/
export const FOUNDER_FAQS: FounderFaq[] = [
  {
    question: 'What is the Founder Card?',
    answer:
      'Founder Card is an access-led membership from Startup Park. It connects founders with infrastructure, community, learning, mentorship, pitch support, visibility and ecosystem opportunities — it is a membership product, not simply a physical card.',
  },
  {
    question: 'Are all plans monthly?',
    answer:
      'Yes. Founder Access (₹5,000), Founder Growth (₹14,999) and Founder Premium (₹24,999) are all recurring monthly memberships.',
  },
  {
    question: 'What does the ₹5,000 plan include?',
    answer:
      'Founder Access includes a Digital Founder ID, a Standard Physical Founder Card, founder community access, free common space / atrium access, selected events and workshops, mentor sessions subject to availability, selected Investor Connect access, a basic pitch deck review, library resources and selected startup showcase opportunities.',
  },
  {
    question: 'What does the ₹14,999 plan include?',
    answer:
      'Founder Growth adds a Premium Physical Founder Card, priority community access, coworking access (free / allowance*), priority or selected events, priority mentor booking, Investor Connect access, free or priority Pitch Studio access, preferential member rates on several services and founder recognition.',
  },
  {
    question: 'What does the ₹24,999 plan include?',
    answer:
      'Founder Premium is the highest tier: priority community access, coworking access (free / allowance*), priority events and workshops, priority mentor booking, priority Investor Connect access, a detailed pitch deck review with feedback, priority for approved mini-theatre programmes, priority showcase opportunities and premium founder recognition.',
  },
  {
    question: 'How does coworking access work?',
    answer:
      'Coworking is included as member access or an allowance depending on your plan. Final usage limits and membership conditions will be confirmed by Startup Park.',
  },
  {
    question: 'How do mentor sessions work?',
    answer:
      'Mentor sessions are booked through Startup Park. On Founder Access they are subject to availability; Founder Growth and Founder Premium receive priority booking. Session frequency will be confirmed by Startup Park.',
  },
  {
    question: 'How does Investor Connect work?',
    answer:
      'Investor Connect gives members access to investor engagement opportunities run by Startup Park — selected access on Founder Access, access on Founder Growth and priority access on Founder Premium. It is an access benefit and is not a guaranteed investor meeting or guaranteed funding.',
  },
  {
    question: 'Can I upgrade my membership?',
    answer:
      'An upgrade path between plans is part of the Founder Card membership design. Final upgrade terms will be confirmed by Startup Park.',
  },
  {
    question: 'How does monthly renewal work?',
    answer:
      'Founder Card is a recurring monthly membership with monthly renewal. Final renewal terms and reminders will be confirmed by Startup Park.',
  },
  {
    question: 'What is the cancellation / refund policy?',
    answer:
      'The cancellation, refund and renewal policy is still being finalised. Final membership conditions will be confirmed by Startup Park before launch.',
  },
  {
    question: 'Are all benefits unlimited?',
    answer:
      'No. Several benefits carry allowances, booking limits or availability conditions, and some services are offered at preferential member rates rather than free. Final usage limits and membership conditions will be confirmed by Startup Park.',
  },
];

/** Final CTA — proposal §6. */
export const FOUNDER_FINAL_CTA = {
  heading: 'BECOME A FOUNDER MEMBER',
  text: 'Join the Startup Park founder ecosystem.',
  ctaLabel: 'JOIN NOW',
};

/** Industry options for the application form (proposal §7). */
export const FOUNDER_INDUSTRIES = [
  'AI / Deep Tech',
  'SaaS / Software',
  'FinTech',
  'HealthTech',
  'EdTech',
  'AgriTech',
  'FoodTech',
  'D2C / Consumer',
  'Robotics / Hardware',
  'Services',
  'Other',
];

/** Funding stage options for the application form (proposal §7). */
export const FOUNDER_FUNDING_STAGES = [
  'Idea / Pre-seed',
  'Bootstrapped',
  'Angel funded',
  'Seed funded',
  'Series A or beyond',
  'Revenue generating',
  'Other',
];

/* ---------------------------------------------------------------------------
 *  PAYMENT & MEMBER-SYSTEM CONFIGURATION (proposal §10)
 *  Nothing below is connected yet. Flip `enabled` to true and implement
 *  `FounderCardService.startPayment()` once a gateway is wired up.
 * -------------------------------------------------------------------------*/
export const FOUNDER_CARD_PAYMENT = {
  /** Set to true ONLY when a real recurring-payment gateway is connected. */
  enabled: false,
  /** e.g. 'razorpay' | 'stripe' | 'cashfree' — informational until connected. */
  provider: '',
  /** Shown to founders as a fallback contact route. */
  supportEmail: 'contact@thestartuppark.com',
};

/**
 * Post-payment capabilities from proposal §10 that still need a backend.
 * Rendered on the confirmation screen so nothing is implied to work yet.
 */
export const FOUNDER_PENDING_INTEGRATIONS = [
  'Online payment gateway (recurring monthly mandate)',
  'Automatic payment confirmation',
  'Membership ID generation',
  'Digital Founder ID and welcome communication',
  'Email + WhatsApp confirmation',
  'Monthly renewal reminders',
  'Plan upgrade path',
  'CRM entry for every lead and member',
  'Member benefit / booking page',
];
