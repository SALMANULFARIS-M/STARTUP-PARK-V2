import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, inject, PLATFORM_ID, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MISSION, PURPOSE, VISION } from '../../data/about.data';
import { ECOSYSTEM_TEASER_INTRO, FOUNDER_JOURNEY_TEASER_INTRO, LATEST_ACTIVITY_INTRO, PARTNER_INVITATION, SPACE_TEASER_INTRO, WHAT_IS_STARTUP_PARK } from '../../data/home.data';
import { ECOSYSTEM_PARTICIPANTS } from '../../data/ecosystem.data';
import { PROGRAM_STAGES } from '../../data/programs.data';
import { SPACE_CLUSTERS } from '../../data/space.data';
import { EVENTS } from '../../data/events.data';
import { TESTIMONIALS } from '../../data/testimonials.data';
import { CURRENT_IMPACT } from '../../data/impact.data';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ecosystemTrigger = viewChild<ElementRef<HTMLElement>>('ecosystemTrigger');

  protected readonly ecosystemEntered = signal(false);

  // 2. What is Startup Park
  protected readonly whatIsStartupPark = WHAT_IS_STARTUP_PARK;
  protected readonly vision = VISION;
  protected readonly mission = MISSION;
  protected readonly purpose = PURPOSE;

  // 3. Ecosystem teaser
  protected readonly ecosystemIntro = ECOSYSTEM_TEASER_INTRO;
  protected readonly ecosystemParticipants = ECOSYSTEM_PARTICIPANTS;

  // 4. Founder journey teaser
  protected readonly founderJourneyIntro = FOUNDER_JOURNEY_TEASER_INTRO;
  protected readonly programStages = PROGRAM_STAGES;

  // 5. Space teaser
  protected readonly spaceIntro = SPACE_TEASER_INTRO;
  protected readonly spaceClusters = SPACE_CLUSTERS;
  protected readonly moments = signal([
    { label: 'Innovation labs', detail: 'Built for prototypes that need to leave the slide deck' },
    { label: 'Demo stages', detail: 'Where products meet their first honest audience' },
    { label: 'Investor rooms', detail: 'Curated conversations, not cold inbox pitches' },
  ]);

  // 6. Latest activity
  protected readonly latestActivityIntro = LATEST_ACTIVITY_INTRO;
  protected readonly latestEvents = EVENTS.slice(0, 3);

  // 7. Impact
  protected readonly impactMetrics = CURRENT_IMPACT;

  // 8. Trust
  protected readonly trustTestimonials = TESTIMONIALS.filter((t) => t.tags.includes('home')).slice(0, 3);

  // 9. Partner invitation
  protected readonly partnerInvitation = PARTNER_INVITATION;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const trigger = this.ecosystemTrigger()?.nativeElement;
    if (!trigger) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.ecosystemEntered.set(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(trigger);
  }
}
