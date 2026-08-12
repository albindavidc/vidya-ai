import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  PendingUserResponse,
  SignupPayload,
  VerifyOtpPayload,
  UserResponse,
  LoginPayload,
  LoginResponse,
} from '../models/auth.models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly _http = inject(HttpClient);
  private readonly _baseUrl = `${environment.apiUrl}/auth`;

  signUp(payload: SignupPayload): Observable<PendingUserResponse> {
    return this._http.post<PendingUserResponse>(`${this._baseUrl}/signup`, payload);
  }

  verifyOtp(payload: VerifyOtpPayload): Observable<UserResponse> {
    return this._http.post<UserResponse>(`${this._baseUrl}/verify-otp`, payload);
  }

  login(payload: LoginPayload): Observable<LoginResponse> {
    return this._http.post<LoginResponse>(`${this._baseUrl}/login`, payload);
  }

  logout(): Observable<{ message: string }> {
    return this._http.post<{ message: string }>(`${this._baseUrl}/logout`, {}, { withCredentials: true });
  }
}
