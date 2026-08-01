import { UserResponse } from './auth.models';

export interface RefreshTokenResponse {
  message: string;
  user: UserResponse;
}
