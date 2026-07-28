import { inject } from '@angular/core';
import { PendingUserResponse, SignupPayload } from './auth.models';
import { tapResponse } from '@ngrx/operators';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { pipe, switchMap, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

interface AuthState {
  pendingUser: PendingUserResponse | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  pendingUser: null,
  isLoading: false,
  error: null,
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withMethods(
    (
      store,
      http = inject(HttpClient),
      router = inject(Router),
      messageService = inject(MessageService),
    ) => ({
      signUp: rxMethod<SignupPayload>(
        pipe(
          tap(() =>
            patchState(store, {
              isLoading: true,
              error: null,
            }),
          ),

          switchMap((payload) =>
            http.post<PendingUserResponse>(`${environment.apiUrl}/auth/signup`, payload).pipe(
              tapResponse({
                next: (pendingUser) => {
                  patchState(store, {
                    pendingUser,
                    isLoading: false,
                  });

                  messageService.add({
                    severity: 'success',
                    summary: 'Registration Successful',
                    detail: 'Verification code has been sent to your email',
                    life: 5000,
                  });

                  router.navigate(['/auth/verify', pendingUser.id]);
                },
                error: (err: Error) => {
                  patchState(store, {
                    isLoading: false,
                    error: err.message || 'Registration failed',
                  });
                  messageService.add({
                    severity: 'error',
                    summary: 'Registration Failed',
                    detail: err.message || 'Registration failed',
                    life: 5000,
                  });
                },
              }),
            ),
          ),
        ),
      ),
    }),
  ),
);
