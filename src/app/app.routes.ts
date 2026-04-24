import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'session-list',
    loadComponent: () =>
      import('./features/session-list/session-list').then((m) => m.SessionList),
  },
  {
    path: 'session-detail/:id',
    loadComponent: () =>
      import('./features/session-detail/session-detail').then((m) => m.SessionDetail),
  },
  {
    path: 'session',
    loadComponent: () =>
      import('./features/session-tracker/session-tracker').then((m) => m.SessionTracker),
  },
  { path: '', redirectTo: 'session-list', pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
