// src/app/app.routes.ts

import { Routes } from '@angular/router';

import { AppRouteSeo, DEFAULT_ROBOTS } from '@lib/seo.service';

const landingSeo: AppRouteSeo = {
  title: 'Sintair',
  description: 'desc',
  robots: DEFAULT_ROBOTS,
};

export const routes: Routes = [
  {
    path: '',
    data: { seo: landingSeo },
    loadComponent: () => import('../pages/main/main.page').then((m) => m.MainPage),
  },
  {
    path: '',
    loadComponent: () => import('../pages/inner/inner.page').then((m) => m.InnerPage),
    children: [
      {
        path: 'privacy-policy',
        loadComponent: () =>
          import('../pages/privacy-policy/privacy-policy.page').then((m) => m.PrivacyPolicyPage),
      },
      {
        path: 'cookie-policy',
        loadComponent: () =>
          import('../pages/cookie-policy/cookie-policy.page').then((m) => m.CookiePolicyPage),
      },
      {
        path: 'terms',
        loadComponent: () => import('../pages/terms/terms.page').then((m) => m.TermsPage),
      },
      {
        path: 'legal-notice',
        loadComponent: () =>
          import('../pages/legal-notice/legal-notice.page').then((m) => m.LegalNoticePage),
      },
    ],
  },
  {
    path: '404',
    loadComponent: () => import('../pages/not-found/not-found.page').then((m) => m.NotFoundPage),
  },
  {
    path: '**',
    redirectTo: '404',
  },
];
