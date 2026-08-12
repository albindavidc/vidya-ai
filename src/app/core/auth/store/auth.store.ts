import { inject } from '@angular/core';
import { SignupPayload, VerifyOtpPayload, UserResponse, LoginPayload } from '../models/auth.models';
import { tapResponse } from '@ngrx/operators';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { MessageService } from 'primeng/api';
import { pipe, switchMap, tap, filter } from 'rxjs';
import { getInitialState } from './auth.state';

const initialState = getInitialState();

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withMethods(
    (
      store,
      authService = inject(AuthService),
      router = inject(Router),
      messageService = inject(MessageService),
    ) => ({
      signUp: rxMethod<SignupPayload>(
        pipe(
          tap(() =>
            patchState(store, {
              loading: true,
              signupStatus: 'pending',
              error: null,
            }),
          ),

          switchMap((payload) =>
            authService.signUp(payload).pipe(
              tapResponse({
                next: (pendingUser) => {
                  if (typeof localStorage !== 'undefined') {
                    localStorage.setItem('pendingUser', JSON.stringify(pendingUser));
                  }
                  patchState(store, {
                    pendingUser,
                    signupStatus: 'success',
                    otpStatus: 'awaiting',
                    loading: false,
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
                    loading: false,
                    signupStatus: 'idle',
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
      verifyOtp: rxMethod<VerifyOtpPayload>(
        pipe(
          tap(() => {
            if (!store.pendingUser()) {
              messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'No pending user found. Please sign up again.',
                life: 5000,
              });
              router.navigate(['/signup']);
            }
          }),
          filter(() => !!store.pendingUser()),
          tap(() => patchState(store, { loading: true, otpStatus: 'verifying', error: null })),
          switchMap((payload) =>
            authService.verifyOtp(payload).pipe(
              tapResponse({
                next: (user) => {
                  if (typeof localStorage !== 'undefined') {
                    localStorage.removeItem('pendingUser');
                    localStorage.setItem('user', JSON.stringify(user));
                  }
                  patchState(store, {
                    loading: false,
                    pendingUser: null,
                    user,
                    isAuthenticated: true,
                    otpStatus: 'verified',
                  });
                  messageService.add({
                    severity: 'success',
                    summary: 'Success',
                    detail: 'Email verified successfully!',
                    life: 3000,
                  });
                  router.navigate(['/articles']);
                },
                error: (err: Error) => {
                  patchState(store, {
                    loading: false,
                    otpStatus: 'failed',
                    error: err.message || 'Invalid OTP',
                  });
                  messageService.add({
                    severity: 'error',
                    summary: 'Verification Failed',
                    detail: err.message || 'Invalid or expired OTP',
                    life: 5000,
                  });
                },
              }),
            ),
          ),
        ),
      ),

      login: rxMethod<LoginPayload>(
        pipe(
          tap(() => patchState(store, { loading: true, error: null })),
          switchMap((payload) =>
            authService.login(payload).pipe(
              tapResponse({
                next: (response) => {
                  if (typeof localStorage !== 'undefined') {
                    localStorage.setItem('user', JSON.stringify(response.user));
                  }
                  patchState(store, {
                    loading: false,
                    user: response.user,
                    isAuthenticated: true,
                  });
                  messageService.add({
                    severity: 'success',
                    summary: 'Success',
                    detail: 'Logged in successfully!',
                    life: 3000,
                  });
                  router.navigate(['/articles']);
                },
                error: (err: Error) => {
                  patchState(store, {
                    loading: false,
                    error: err.message || 'Login failed',
                  });
                  messageService.add({
                    severity: 'error',
                    summary: 'Login Failed',
                    detail: err.message || 'Invalid credentials',
                    life: 5000,
                  });
                },
              }),
            ),
          ),
        ),
      ),

      setAuthenticated(user: UserResponse): void {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('user', JSON.stringify(user));
        }
        patchState(store, {
          user,
          isAuthenticated: true,
          loading: false,
          error: null,
        });
      },

      logout: rxMethod<void>(
        pipe(
          tap(() => patchState(store, { loading: true })),
          switchMap(() =>
            authService.logout().pipe(
              tapResponse({
                next: () => {
                  if (typeof localStorage !== 'undefined') {
                    localStorage.removeItem('user');
                    localStorage.removeItem('pendingUser');
                  }
                  patchState(store, {
                    user: null,
                    isAuthenticated: false,
                    loading: false,
                    error: null,
                  });
                  messageService.add({
                    severity: 'success',
                    summary: 'Logged Out',
                    detail: 'You have been signed out successfully.',
                    life: 3000,
                  });
                  router.navigate(['/login']);
                },
                error: () => {
                  if (typeof localStorage !== 'undefined') {
                    localStorage.removeItem('user');
                    localStorage.removeItem('pendingUser');
                  }
                  patchState(store, {
                    user: null,
                    isAuthenticated: false,
                    loading: false,
                    error: null,
                  });
                  router.navigate(['/login']);
                },
              }),
            ),
          ),
        ),
      ),
    }),
  ),
);
