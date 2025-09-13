import { HttpResponse } from "../../../network/HttpResponse";
import { HttpService } from "../../../network/HttpService";
import { CompleteTalentProfileDto } from "../../entities/complete-talent-profile";
import { IProfileRepository } from "./IProfileRepository";
import { API_ENDPOINTS } from '../../../network/endpoints';

export class AuthRepositoryImpl
  extends HttpService
  implements IProfileRepository
{
  async completeTalentProfile(
    dto: CompleteTalentProfileDto
  ): Promise<HttpResponse<CompleteTalentProfileDto>> {
    try {
      const res = await this.http.post<CompleteTalentProfileDto>(
        API_ENDPOINTS.auth.register,
        dto
      );
      return HttpResponse.success(res, "Login successful", 200);
    } catch (error: any) {
      return HttpResponse.error(
        error.response?.data,
        error.message,
        error.response?.status
      );
    }
  }
}
