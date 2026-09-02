import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import {
  FounderApplication,
  FounderPaymentResult,
  FounderPlan,
} from '../models/founder-card.model';
import { FOUNDER_CARD_PAYMENT, FOUNDER_PLANS } from '../data/founder-card.data';

/** Result of trying to store an application. */
export type FounderSubmitResult =
  | { status: 'stored' }
  | { status: 'not_configured' };

/**
 * Founder Card service — migrated from the previous Startup Park build.
 *
 * TWO DELIBERATE INTEGRATION POINTS, BOTH UNCONNECTED
 * ---------------------------------------------------
 * The previous implementation posted to a serverless route
 * (`api/founder-card.js`) that proxied to a Google Apps Script. That route was
 * never configured and answered 503, so the UI treated every submission as
 * "not stored". This project has no `/api` layer and no backend, so rather
 * than POST to an endpoint that does not exist, the same `not_configured`
 * outcome is reported directly. The user-visible behaviour is unchanged: the
 * application is never claimed to have been stored, and the founder is given
 * the e-mail fallback instead.
 *
 * Nothing here fabricates a stored application or a completed payment.
 */
@Injectable({ providedIn: 'root' })
export class FounderCardService {
  /** All Founder Card plans, in display order. */
  get plans(): FounderPlan[] {
    return FOUNDER_PLANS;
  }

  /** Look up a plan by id, falling back to the first plan. */
  getPlan(id: string | null | undefined): FounderPlan {
    return FOUNDER_PLANS.find((p) => p.id === id) ?? FOUNDER_PLANS[0];
  }

  /**
   * Stores the Founder Card application (proposal §7 "Apply").
   *
   * INTEGRATION POINT: when a CRM / member-system endpoint exists, POST the
   * payload to it here (add `provideHttpClient()` to `app.config.ts` first)
   * and return `{ status: 'stored' }` only on a genuine success response.
   */
  submitApplication(
    _payload: FounderApplication,
  ): Observable<FounderSubmitResult> {
    return of<FounderSubmitResult>({ status: 'not_configured' });
  }

  /**
   * PAYMENT GATEWAY INTEGRATION POINT — NOT CONNECTED.
   *
   * Founder Card is a RECURRING MONTHLY membership, so a gateway must be set
   * up with a subscription / e-mandate rather than a one-off charge.
   *
   * To connect one:
   *   1. Set `FOUNDER_CARD_PAYMENT.enabled = true` in `founder-card.data.ts`.
   *   2. Create the subscription server-side with the secret key and return a
   *      hosted-checkout URL.
   *   3. Return `{ status: 'redirect', url }` — the checkout page already
   *      handles the redirect.
   *   4. Handle the webhook to trigger everything in
   *      `FOUNDER_PENDING_INTEGRATIONS`.
   */
  startPayment(
    _application: FounderApplication,
  ): Observable<FounderPaymentResult> {
    if (!FOUNDER_CARD_PAYMENT.enabled) {
      return of<FounderPaymentResult>({ status: 'gateway_not_configured' });
    }

    return of<FounderPaymentResult>({ status: 'gateway_not_configured' });
  }
}
