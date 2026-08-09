import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'heroes', pathMatch: 'full' },
  {
    path: 'heroes',
    loadComponent: () => import('./pages/hero-list/hero-list').then((m) => m.HeroList),
  },
  {
    path: 'heroes/new',
    loadComponent: () => import('./pages/hero-form/hero-form').then((m) => m.HeroForm),
  },
  {
    path: 'heroes/:id/edit',
    loadComponent: () => import('./pages/hero-form/hero-form').then((m) => m.HeroForm),
  },
  { path: '**', redirectTo: 'heroes' },
];
