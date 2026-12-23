import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Niyomodo — Build in a new mode.',
    loadComponent: () => import('./features/landing/landing.page').then((m) => m.LandingPage),
  },
  { path: '**', redirectTo: '' },
];
