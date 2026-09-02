import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  FOUNDER_CARD_FOOTNOTE,
  FOUNDER_CARD_PAYMENT,
  FOUNDER_FUNDING_STAGES,
  FOUNDER_INDUSTRIES,
  FOUNDER_PENDING_INTEGRATIONS,
  FOUNDER_PLANS,
} from '../../data/founder-card.data';
import { FounderApplication, FounderPlan } from '../../models/founder-card.model';
import { FounderCardService } from '../../services/founder-card.service';

/**
 * Outcome of the submit + payment attempt.
 * There is deliberately no "payment succeeded" state — no gateway is
 * connected, so a successful payment is never claimed.
 */
type CheckoutOutcome =
  | 'none'
  | 'submitted-awaiting-payment'
  | 'not-configured'
  | 'failed';

/**
 * Founder Card checkout (`/founder-card/checkout`).
 *
 * PLAN SELECTION -> FOUNDER DETAILS -> REVIEW -> PAYMENT (integration point).
 * Migrated from the previous Startup Park build with the same fields,
 * validation rules, step gating and honest not-connected outcomes.
 */
@Component({
  selector: 'app-founder-card-checkout',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './founder-card-checkout.html',
  // Driven entirely by client state (selected plan / step), so it renders
  // fresh in the browser rather than hydrating the prerendered HTML.
  host: { ngSkipHydration: 'true' },
})
export class FounderCardCheckout implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly founderCardService = inject(FounderCardService);

  protected readonly plans: FounderPlan[] = FOUNDER_PLANS;
  protected readonly industries = FOUNDER_INDUSTRIES;
  protected readonly fundingStages = FOUNDER_FUNDING_STAGES;
  protected readonly payment = FOUNDER_CARD_PAYMENT;
  protected readonly pendingIntegrations = FOUNDER_PENDING_INTEGRATIONS;
  protected readonly footnote = FOUNDER_CARD_FOOTNOTE;
  protected readonly stepLabels = ['Choose plan', 'Founder details', 'Review'];

  /** Controls that belong to step 2 — terms acceptance lives on step 3. */
  private readonly detailControls = [
    'fullName',
    'email',
    'mobile',
    'startupName',
    'industry',
    'fundingStage',
  ];

  protected readonly selectedPlan = signal<FounderPlan>(FOUNDER_PLANS[0]);
  protected readonly step = signal(1);
  protected readonly isSubmitting = signal(false);
  protected readonly outcome = signal<CheckoutOutcome>('none');
  protected readonly errorDetail = signal('');
  protected readonly formError = signal('');

  protected form!: FormGroup;

  ngOnInit(): void {
    // Minimum fields specified by management (proposal §7) + terms acceptance.
    this.form = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      startupName: ['', Validators.required],
      industry: ['', Validators.required],
      fundingStage: ['', Validators.required],
      message: [''],
      termsAccepted: [false, Validators.requiredTrue],
    });

    // Plan can be preselected from the page: /founder-card/checkout?plan=<id>
    this.route.queryParamMap.subscribe((params) => {
      this.selectedPlan.set(this.founderCardService.getPlan(params.get('plan')));
    });
  }

  /** Step 2 is complete — deliberately excludes the step-3 terms checkbox. */
  protected get detailsValid(): boolean {
    return this.detailControls.every((name) => !!this.form?.get(name)?.valid);
  }

  private markDetailsTouched(): void {
    this.detailControls.forEach((name) => this.form.get(name)?.markAsTouched());
  }

  protected selectPlan(plan: FounderPlan): void {
    this.selectedPlan.set(plan);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { plan: plan.id },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  protected goToStep(step: number): void {
    // Never let a user skip forward past an incomplete step.
    if (step === 3 && !this.detailsValid) {
      this.markDetailsTouched();
      this.formError.set('Please complete the required fields.');
      return;
    }
    this.formError.set('');
    this.step.set(step);
    this.scrollToTop();
  }

  protected next(): void {
    if (this.step() === 2 && !this.detailsValid) {
      this.markDetailsTouched();
      this.formError.set('Please complete the required fields.');
      return;
    }
    this.goToStep(Math.min(this.step() + 1, 3));
  }

  protected back(): void {
    this.goToStep(Math.max(this.step() - 1, 1));
  }

  /** Field is invalid and the user has already interacted with it. */
  protected invalid(name: string): boolean {
    const control = this.form?.get(name);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  protected buildApplication(): FounderApplication {
    const v = this.form.getRawValue();
    const plan = this.selectedPlan();
    return {
      planId: plan.id,
      planName: plan.name,
      price: plan.price,
      currency: plan.currency,
      billingPeriod: plan.billingPeriod,
      fullName: v.fullName,
      email: v.email,
      mobile: v.mobile,
      startupName: v.startupName,
      industry: v.industry,
      fundingStage: v.fundingStage,
      message: v.message,
      termsAccepted: v.termsAccepted,
      submittedAt: new Date().toISOString(),
    };
  }

  /**
   * Step 3 action: store the application, then hand off to the payment
   * integration point. No gateway is connected, so the flow ends on an honest
   * "payment still to be arranged" state — never a fake payment confirmation.
   */
  protected proceedToPayment(): void {
    if (!this.detailsValid) {
      this.markDetailsTouched();
      this.step.set(2);
      return;
    }

    if (this.form.get('termsAccepted')?.invalid) {
      this.form.get('termsAccepted')?.markAsTouched();
      this.formError.set('Please accept the terms to continue.');
      return;
    }

    this.isSubmitting.set(true);
    this.outcome.set('none');
    this.errorDetail.set('');
    this.formError.set('');

    const application = this.buildApplication();

    this.founderCardService.submitApplication(application).subscribe({
      next: (result) => {
        if (result.status === 'not_configured') {
          this.isSubmitting.set(false);
          this.outcome.set('not-configured');
          this.scrollToTop();
          return;
        }

        this.founderCardService.startPayment(application).subscribe({
          next: (payResult) => {
            this.isSubmitting.set(false);
            if (payResult.status === 'redirect') {
              // Real gateway connected: hand the founder over to checkout.
              if (isPlatformBrowser(this.platformId)) {
                window.location.href = payResult.url;
              }
              return;
            }
            this.outcome.set('submitted-awaiting-payment');
            this.scrollToTop();
          },
          error: () => {
            this.isSubmitting.set(false);
            this.outcome.set('submitted-awaiting-payment');
            this.scrollToTop();
          },
        });
      },
      error: (err) => {
        this.isSubmitting.set(false);
        this.outcome.set('failed');
        this.errorDetail.set(err?.message ?? 'Unknown error');
        this.scrollToTop();
      },
    });
  }

  protected retry(): void {
    this.outcome.set('none');
    this.errorDetail.set('');
    this.step.set(3);
  }

  /** Fallback route when the application could not be stored. */
  protected get mailtoFallback(): string {
    const v = this.form?.getRawValue() ?? {};
    const plan = this.selectedPlan();
    const subject = `Founder Card application — ${plan.name}`;
    const body = [
      `Plan: ${plan.name}`,
      `Price: ${plan.currency}${plan.price} per ${plan.billingPeriod}`,
      '',
      `Full name: ${v.fullName ?? ''}`,
      `Email: ${v.email ?? ''}`,
      `Mobile: ${v.mobile ?? ''}`,
      `Startup / Company: ${v.startupName ?? ''}`,
      `Industry: ${v.industry ?? ''}`,
      `Funding stage: ${v.fundingStage ?? ''}`,
      `Message: ${v.message ?? ''}`,
    ].join('\n');

    return `mailto:${this.payment.supportEmail}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  private scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
