import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  FOUNDER_CARD_FOOTNOTE,
  FOUNDER_COMMUNITY,
  FOUNDER_COMPARISON,
  FOUNDER_FACILITIES,
  FOUNDER_FAQS,
  FOUNDER_FINAL_CTA,
  FOUNDER_HERO,
  FOUNDER_PLANS,
  FOUNDER_STEPS,
  FOUNDER_VALUES,
} from '../../data/founder-card.data';

/**
 * Founder Card (`/founder-card`).
 *
 * Migrated from the previous Startup Park build. All content renders from
 * `src/app/data/founder-card.data.ts`, which is the management-approved
 * proposal content copied over verbatim — nothing is hard-coded here.
 */
@Component({
  selector: 'app-founder-card',
  imports: [RouterLink],
  templateUrl: './founder-card.html',
})
export class FounderCard {
  protected readonly hero = FOUNDER_HERO;
  protected readonly values = FOUNDER_VALUES;
  protected readonly plans = FOUNDER_PLANS;
  protected readonly comparison = FOUNDER_COMPARISON;
  protected readonly facilities = FOUNDER_FACILITIES;
  protected readonly community = FOUNDER_COMMUNITY;
  protected readonly steps = FOUNDER_STEPS;
  protected readonly faqs = FOUNDER_FAQS;
  protected readonly finalCta = FOUNDER_FINAL_CTA;
  protected readonly footnote = FOUNDER_CARD_FOOTNOTE;

  /** Which plan currently has its full benefit list revealed. */
  private readonly expandedPlanId = signal<string | null>(null);

  protected isExpanded(planId: string): boolean {
    return this.expandedPlanId() === planId;
  }

  protected toggleBenefits(planId: string): void {
    this.expandedPlanId.update((current) => (current === planId ? null : planId));
  }
}
