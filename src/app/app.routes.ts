import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'signup', pathMatch: 'full' },
  {
    path: 'signup',
    loadComponent: () =>
      import('./features/auth/signup/signup').then((m) => m.Signup),
  },
  {
    path: 'auth/verify/:id',
    loadComponent: () =>
      import('./features/auth/otp/otp').then((m) => m.Otp),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login').then((m) => m.Login),
  }
];
