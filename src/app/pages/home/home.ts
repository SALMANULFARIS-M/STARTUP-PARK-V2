import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, inject, PLATFORM_ID, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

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

  protected readonly stats = signal([
    { value: '200+', label: 'Startups supported' },
    { value: '₹600 Cr+', label: 'Funding accessed' },
    { value: '10,000+', label: 'Jobs created' },
  ]);

  protected readonly pillars = signal([
    {
      number: '01',
      eyebrow: 'Build',
      title: 'Spaces made for focused work.',
      description: 'Purpose-built zones for focus, collaboration and the work that needs more than a coffee shop corner.',
      link: '/coworking',
      linkLabel: 'Explore spaces',
    },
    {
      number: '02',
      eyebrow: 'Grow',
      title: 'Support for what comes next.',
      description: 'Mentorship, operator sessions and practical guidance for founders building real momentum.',
      link: '/services',
      linkLabel: 'See programs',
    },
    {
      number: '03',
      eyebrow: 'Connect',
      title: 'The right people in one orbit.',
      description: 'Investors, partners and fellow builders—introductions that turn into opportunities.',
      link: '/ecosystem',
      linkLabel: 'Meet the network',
    },
  ]);

  protected readonly moments = signal([
    { label: 'Innovation labs', detail: 'Built for prototypes that need to leave the slide deck' },
    { label: 'Demo stages', detail: 'Where products meet their first honest audience' },
    { label: 'Investor rooms', detail: 'Curated conversations, not cold inbox pitches' },
  ]);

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
