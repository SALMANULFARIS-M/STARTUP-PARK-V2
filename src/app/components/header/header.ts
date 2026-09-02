import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  HostListener,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class AppHeader {
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly menuOpen = signal(false);

  protected readonly navItems = signal([
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Ecosystem', path: '/ecosystem' },
    { label: 'Programs', path: '/programs' },
    { label: 'Space', path: '/space' },
    { label: 'Updates', path: '/events' },
    { label: 'Contact', path: '/contact' },
  ]);

  protected readonly mobileNavItems = signal([
    { number: '01', label: 'Home', path: '/' },
    { number: '02', label: 'About', path: '/about' },
    { number: '03', label: 'Ecosystem', path: '/ecosystem' },
    { number: '04', label: 'Programs', path: '/programs' },
    { number: '05', label: 'Space', path: '/space' },
    { number: '06', label: 'Updates', path: '/events' },
    { number: '07', label: 'Contact', path: '/contact' },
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
