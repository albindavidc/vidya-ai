import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { Role } from './core/auth/models/auth.models';

export const routes: Routes = [
  { path: '', redirectTo: 'articles', pathMatch: 'full' },
  {
    path: 'signup',
    loadComponent: () => import('./features/auth/signup/signup').then((m) => m.Signup),
  },
  {
    path: 'auth/verify/:id',

    loadComponent: () => import('./features/auth/otp/otp').then((m) => m.Otp),
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    data: {
      roles: [Role.ADMIN],
    },
    loadComponent: () =>
      import('./features/admin/admin-dashboard/admin-dashboard').then((m) => m.AdminDashboard),
  },
  {
    path: 'articles',
    canActivate: [authGuard],
    data: {
      roles: [Role.ADMIN, Role.USER],
    },
    loadComponent: () =>
      import('./features/articles/pages/article-list/article-list').then((m) => m.ArticleList),
  },
  {
    path: 'articles/create',
    canActivate: [authGuard],
    data: {
      roles: [Role.ADMIN, Role.USER],
    },
    loadComponent: () =>
      import('./features/articles/pages/article-editor/article-editor').then(
        (m) => m.ArticleEditor,
      ),
  },
  {
    path: 'articles/view/:id',
    canActivate: [authGuard],
    data: {
      roles: [Role.ADMIN, Role.USER],
    },
    loadComponent: () =>
      import('./features/articles/pages/article-view/article-view').then((m) => m.ArticleView),
  },
  {
    path: 'articles/edit/:id',
    canActivate: [authGuard],
    data: {
      roles: [Role.ADMIN, Role.USER],
    },
    loadComponent: () =>
      import('./features/articles/pages/article-editor/article-editor').then(
        (m) => m.ArticleEditor,
      ),
  },
  {
    path: 'unauthorized',
    loadComponent: () => import('./features/unauthorized/unauthorized').then((m) => m.Unauthorized),
  },
];
