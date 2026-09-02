import { Routes } from '@angular/router';

export const routes: Routes = [
   {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about').then(m => m.About)
  },
  {
    path: 'ecosystem',
    loadComponent: () =>
      import('./pages/ecosystem/ecosystem').then(m => m.Ecosystem)
  },
  {
    path: 'programs',
    loadComponent: () =>
      import('./pages/programs/programs').then(m => m.Programs)
  },
  {
    path: 'space',
    loadComponent: () =>
      import('./pages/space/space').then(m => m.Space)
  },
  {
    path: 'events',
    loadComponent: () =>
      import('./pages/events/events').then(m => m.Events)
  },
  {
    path: 'gallery',
    loadComponent: () =>
      import('./pages/gallery/gallery').then(m => m.Gallery)
  },
  {
    path: 'partner',
    loadComponent: () =>
      import('./pages/partner/partner').then(m => m.Partner)
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact').then(m => m.Contact)
  },
  {
    path: 'founder-card',
    loadComponent: () =>
      import('./pages/founder-card/founder-card').then(m => m.FounderCard)
  },
  {
    path: 'founder-card/checkout',
    loadComponent: () =>
      import('./pages/founder-card-checkout/founder-card-checkout').then(
        m => m.FounderCardCheckout
      )
  },
  {
    path: '**',
    redirectTo: ''
  }
];
