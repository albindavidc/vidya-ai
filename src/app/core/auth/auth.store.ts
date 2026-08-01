import { inject } from '@angular/core';
import {
  PendingUserResponse,
  SignupPayload,
  VerifyOtpPayload,
  UserResponse,
  LoginPayload,
  LoginResponse,
} from './auth.models';
import { tapResponse } from '@ngrx/operators';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { pipe, switchMap, tap, filter } from 'rxjs';
import { environment } from '../../../environments/environment';

interface AuthState {
  user: UserResponse | null;
  isAuthenticated: boolean;

  signupStatus: 'idle' | 'pending' | 'success';
  otpStatus: 'idle' | 'awaiting' | 'verifying' | 'verified' | 'failed';

  loading: boolean;
  error: string | null;
  pendingUser: PendingUserResponse | null;
}

const getInitialState = (): AuthState => {
  let pendingUser = null;
  let user = null;
  let isAuthenticated = false;

  if (typeof localStorage !== 'undefined') {
    const storedPendingUser = localStorage.getItem('pendingUser');
    if (storedPendingUser) {
      try {
        pendingUser = JSON.parse(storedPendingUser);
      } catch (e) {
        console.error('Failed to parse pendingUser from localStorage', e);
      }
    }

    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        user = JSON.parse(storedUser);
        isAuthenticated = true;
      } catch (e) {
        console.error('Failed to parse user from localStorage', e);
      }
    }
  }

  return {
    user,
    isAuthenticated,
    signupStatus: 'idle',
    otpStatus: 'idle',
    loading: false,
    error: null,
    pendingUser,
  };
};

const initialState: AuthState = getInitialState();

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
              loading: true,
              signupStatus: 'pending',
              error: null,
            }),
          ),

          switchMap((payload) =>
            http.post<PendingUserResponse>(`${environment.apiUrl}/auth/signup`, payload).pipe(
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
            http.post<UserResponse>(`${environment.apiUrl}/auth/verify-otp`, payload).pipe(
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
                  router.navigate(['/']);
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
            http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, payload).pipe(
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
                  router.navigate(['/']);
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

      logout(): void {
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
      },
    }),
  ),
);
