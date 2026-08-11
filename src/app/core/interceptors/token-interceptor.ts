import {
  HttpClient,
  HttpErrorResponse,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthStore } from '../auth/store/auth.store';
import { RefreshCoordinator } from '../auth/services/refresh-coordinator.service';
import { environment } from '../../../environments/environment';
import { catchError, filter, switchMap, take, throwError } from 'rxjs';
import { RefreshTokenResponse } from '../auth/models/refresh-token.model';

const addCredentials = <T>(req: HttpRequest<T>): HttpRequest<T> => {
  return req.clone({ withCredentials: true });
};

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const http = inject(HttpClient);
  const router = inject(Router);

  const authStore = inject(AuthStore);
  const refreshCoordinator = inject(RefreshCoordinator);

  // only attach credentials to our API requests
  const isApiRequest = req.url.startsWith(environment.apiUrl);
  const request = isApiRequest ? addCredentials(req) : req;

  return next(request).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status !== 401) {
        return throwError(() => err);
      }

      if (req.url.includes('/auth/')) {
        return throwError(() => err);
      }

      if (refreshCoordinator.isRefreshing) {
        return refreshCoordinator.refreshCompleted$.pipe(
          filter(Boolean),
          take(1),
          switchMap(() => next(request)),
        );
      }
      refreshCoordinator.startRefresh();

      return http
        .post<RefreshTokenResponse>(
          `${environment.apiUrl}/auth/refresh`,
          {},
          {
            withCredentials: true,
          },
        )
        .pipe(
          switchMap(({ user }) => {
            refreshCoordinator.finishRefresh();
            authStore.setAuthenticated(user);
            return next(request);
          }),
          catchError((refreshErr) => {
            refreshCoordinator.failRefresh();
            authStore.logout();
            router.navigate(['/login']);
            return throwError(() => refreshErr);
          }),
        );
    }),
  );
};
