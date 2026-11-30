import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home.page').then((m) => m.HomePage) },
  {
    path: 'politica-de-privacidade',
    loadComponent: () => import('./pages/privacy.page').then((m) => m.PrivacyPage),
  },
  { path: '**', redirectTo: '' },
];
