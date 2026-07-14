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
    path: 'coworking',
    loadComponent: () =>
      import('./pages/coworking/coworking').then(m => m.Coworking)
  },
  {
    path: 'ecosystem',
    loadComponent: () =>
      import('./pages/ecosystem/ecosystem').then(m => m.Ecosystem)
  },
  {
    path: 'services',
    loadComponent: () =>
      import('./pages/services/services').then(m => m.Services)
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact').then(m => m.Contact)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
