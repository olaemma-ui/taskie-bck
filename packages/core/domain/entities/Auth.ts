import { User } from './User';

export interface RegisterDto {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: "TALENT" | "CLIENT" | "ADMIN";
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface VerifyOtpDto {
  otp: string;
}

export interface ResendOtpDto {
  email: string;
}

export interface ForgotPasswordDto {
  email: string;
}

export interface ResetPasswordDto {
  token: string;
  newPassword: string;
}



// ########## ===== Response Object ===== ############## //
export interface AuthResponse {
  accessToken: string;
  user: User;
}

export interface RegisterResponse {
  verificationToken: string,
  user: User
}

//
export interface VerificationResponse {
  email: string;
  verified: boolean;
  accessToken: string;
  user: User;
}

export interface ReseendOTPResponse {
  verificationToken: string,
  user: User
}

