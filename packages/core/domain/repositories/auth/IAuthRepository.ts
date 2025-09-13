import {
  RegisterDto,
  LoginDto,
  VerifyOtpDto,
  ResendOtpDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  AuthResponse,
  VerificationResponse,
  ReseendOTPResponse,
} from "../../entities/Auth";
import { User } from "../../entities/User";
import { HttpResponse } from "../../../network/HttpResponse";

export interface IAuthRepository {
  register(
    dto: RegisterDto
  ): Promise<HttpResponse<{ verificationToken: string }>>;
  login(dto: LoginDto): Promise<HttpResponse<AuthResponse>>;
  verifyOtp(dto: VerifyOtpDto): Promise<HttpResponse<VerificationResponse>>;
  resendOtp(dto: ResendOtpDto): Promise<HttpResponse<ReseendOTPResponse>>;
  forgotPassword(dto: ForgotPasswordDto): Promise<void>;
  resetPassword(dto: ResetPasswordDto): Promise<void>;
  me(): Promise<User>;
}
