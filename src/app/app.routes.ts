import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'session',
    loadComponent: () =>
      import('./features/session-tracker/session-tracker').then((m) => m.SessionTracker),
  },
  { path: '', redirectTo: 'session', pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
