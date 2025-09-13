import {
  RegisterDto,
  LoginDto,
  AuthResponse,
  VerifyOtpDto,
  ResendOtpDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  VerificationResponse,
  ReseendOTPResponse,
} from "../../entities/Auth";
import { User } from "../../entities/User";
import { IAuthRepository } from "./IAuthRepository";
import { HttpService } from "../../../network/HttpService";
import { API_ENDPOINTS } from "../../../network/endpoints";
import { HttpResponse } from "../../../network/HttpResponse";

export class AuthRepositoryImpl extends HttpService implements IAuthRepository {
  async register(
    dto: RegisterDto
  ): Promise<HttpResponse<{ verificationToken: string }>> {
    try {
      const res = await this.http.post<{ data: { verificationToken: string } }>(
        API_ENDPOINTS.auth.register,
        dto
      );
      return HttpResponse.success(res.data, "Login successful", 200);
    } catch (error: any) {
      return HttpResponse.error(
        error.response?.data,
        error.message,
        error.response?.status
      );
    }
  }

  async login(dto: LoginDto): Promise<HttpResponse<AuthResponse>> {
    try {
      const res = await this.http.post<{ data: AuthResponse }>(
        API_ENDPOINTS.auth.login,
        dto
      );
      return HttpResponse.success(res.data, "Sign up successful", 200);
    } catch (error: any) {
      return HttpResponse.error(
        error.response?.data,
        error.message,
        error.response?.status
      );
    }
  }

  async verifyOtp(
    dto: VerifyOtpDto
  ): Promise<HttpResponse<VerificationResponse>> {
    try {
      const res = await this.http.post<{ data: VerificationResponse }>(
        API_ENDPOINTS.auth.verifyOtp,
        dto
      );
      return HttpResponse.success(
        res.data,
        "OTP resent",
        200
      );
    } catch (error: any) {
      return HttpResponse.error(
        error.response?.data,
        error.message,
        error.response?.status
      );
    }
  }
  async resendOtp(
    dto: ResendOtpDto
  ): Promise<HttpResponse<ReseendOTPResponse>> {
    try {
      const res = await this.http.post<{ data: ReseendOTPResponse }>(
        API_ENDPOINTS.auth.resendOtp,
        dto
      );
      return HttpResponse.success(
        res.data,
        "Account verified successfully",
        200
      );
    } catch (error: any) {
      return HttpResponse.error(
        error.response?.data,
        error.message,
        error.response?.status
      );
    }
  }

  async forgotPassword(dto: ForgotPasswordDto): Promise<void> {
    await this.http.post(API_ENDPOINTS.auth.forgotPassword, dto);
  }

  async resetPassword(dto: ResetPasswordDto): Promise<void> {
    await this.http.post(API_ENDPOINTS.auth.resetPassword, dto);
  }

  async me(): Promise<User> {
    const res = await this.http.get<{ data: User }>(API_ENDPOINTS.auth.me);
    return res.data;
  }
}
