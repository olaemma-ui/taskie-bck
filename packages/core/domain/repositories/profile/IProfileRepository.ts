import { HttpResponse } from "../../../network/HttpResponse";
import { CompleteTalentProfileDto } from "../../entities/complete-talent-profile";

export interface IProfileRepository {
  completeTalentProfile(
    dto: CompleteTalentProfileDto
  ): Promise<HttpResponse<CompleteTalentProfileDto>>;

  //   completeClientProfile(
  //     dto: CompleteClientProfileDto
  //   ): Promise<HttpResponse<any>>;
}
