/**
 * Founder Card — type definitions.
 *
 * All editable content lives in `src/app/shared/data/founder-card.data.ts`.
 */

/** One of the three monthly Founder Card memberships. */
export interface FounderPlan {
  /** Stable id — used in the checkout URL (`/founder-card/checkout?plan=<id>`). */
  id: string;
  /** Plan name, e.g. "Founder Growth". */
  name: string;
  /** Monthly price. Change this single number to change the price everywhere. */
  price: number;
  /** Currency symbol rendered before the price. */
  currency: string;
  /** Billing period. Every Founder Card plan is a recurring monthly membership. */
  billingPeriod: 'month';
  /** Short positioning line from the management proposal. */
  positioning: string;
  /** "Ideal for" audience line from the management proposal. */
  idealFor: string;
  /** Website description, verbatim from the management proposal. */
  description: string;
  /** Optional badge, e.g. "MOST POPULAR" / "PREMIUM". Empty string = no badge. */
  badge: string;
  /** Gives the plan the premium visual treatment. */
  featured: boolean;
  /** Call-to-action label. */
  ctaLabel: string;
  /** Plan image — replace with the final Founder Card artwork. */
  image: string;
  /** Alt text for the plan image (accessibility). */
  imageAlt: string;
  /** The 5–7 headline benefits shown on the card by default. */
  highlights: string[];
  /** The full benefit list, revealed by "View all benefits". */
  benefits: string[];
}

/** One row of the full plan comparison table. */
export interface FounderComparisonRow {
  label: string;
  /** Keyed by `FounderPlan.id`. `true` renders as a check icon. */
  values: Record<string, string | boolean>;
}

/** A Startup Park facility shown in the infrastructure section. */
export interface FounderFacility {
  title: string;
  /** Lucide icon name — must be registered in `app.config.ts`. */
  icon: string;
  text: string;
  image: string;
  imageAlt: string;
}

/** A placeholder slot for founder stories / testimonials. */
export interface FounderStorySlot {
  /** Category label, e.g. "Founder story". */
  kind: string;
  /** Placeholder text — replace with real, attributable content. */
  placeholder: string;
  image: string;
  imageAlt: string;
}

export interface FounderFaq {
  question: string;
  answer: string;
}

/** Payload posted to `/api/founder-card`. */
export interface FounderApplication {
  planId: string;
  planName: string;
  price: number;
  currency: string;
  billingPeriod: string;
  fullName: string;
  email: string;
  mobile: string;
  startupName: string;
  industry: string;
  fundingStage: string;
  message: string;
  termsAccepted: boolean;
  submittedAt: string;
}

/** Result of the (not yet connected) payment step. */
export type FounderPaymentResult =
  | { status: 'gateway_not_configured' }
  | { status: 'redirect'; url: string };
