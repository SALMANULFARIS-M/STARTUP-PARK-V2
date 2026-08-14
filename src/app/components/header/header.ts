import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  HostListener,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class AppHeader {
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly menuOpen = signal(false);

  protected readonly navItems = signal([
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Coworking', path: '/coworking' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
  ]);

  protected readonly mobileNavItems = signal([
    { number: '01', label: 'Home', path: '/' },
    { number: '02', label: 'About', path: '/about' },
    { number: '03', label: 'Coworking', path: '/coworking' },
    { number: '04', label: 'Services', path: '/services' },
  ]);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
    this.syncBodyScroll();
  }

  protected closeMenu(): void {
    if (!this.menuOpen()) {
      return;
    }

    this.menuOpen.set(false);
    this.syncBodyScroll();
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeMenu();
  }

  private syncBodyScroll(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
  }
}
