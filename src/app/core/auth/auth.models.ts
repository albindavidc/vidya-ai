export enum Role {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export interface SignupPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: Role;
}

export interface VerifyOtpPayload {
  email: string;
  otp: string;
}

export interface PendingUserResponse {
  id: string;
  email: string;
  message: string;
  expiresAt: string;
}

export interface UserResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: UserResponse;
  message: string;
}
