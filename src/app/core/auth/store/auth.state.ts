import { PendingUserResponse, UserResponse } from "../models/auth.models";

export interface AuthState {
  user: UserResponse | null;
  isAuthenticated: boolean;

  signupStatus: 'idle' | 'pending' | 'success';
  otpStatus: 'idle' | 'awaiting' | 'verifying' | 'verified' | 'failed';

  loading: boolean;
  error: string | null;
  pendingUser: PendingUserResponse | null;
}

export const getInitialState = (): AuthState => {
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
