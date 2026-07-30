import z from 'zod';

export enum Role {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export const ClientSignupSchema = z.object({
  firstName: z
    .string()
    .min(2, 'atleast 2 characters required')
    .max(50, 'atmost 50 characters allowed'),
  lastName: z
    .string()
    .min(2, 'atleast 2 characters required')
    .max(50, 'atmost 50 characters allowed'),
  email: z.string().email('invali'),
  password: z.string().min(6, 'atleast 6 characters required'),
  role: z.nativeEnum(Role).default(Role.USER),
});

export type SignupPayload = z.infer<typeof ClientSignupSchema>;

export const ClientVerifyOtpSchema = z.object({
  email: z.string().email(),
  otp: z.string().length(6),
});

export type VerifyOtpPayload = z.infer<typeof ClientVerifyOtpSchema>;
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
