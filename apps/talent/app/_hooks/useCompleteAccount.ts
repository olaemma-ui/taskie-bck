"use client";

import { AxiosHttpClient } from "../../../../packages/core/network/AxiosHttpClient";
import { AuthRepositoryImpl } from "../../../../packages/core/domain/repositories/auth/AuthRepositoryImpl";
import { LoginDto } from "../../../../packages/core/domain/entities/Auth";
import { useMutation } from "@tanstack/react-query";
import { CompleteTalentProfileDto } from '../../../../packages/core/domain/entities/complete-talent-profile';
import { ProfileRepositoryImpl } from '../../../../packages/core/domain/repositories/profile/ProfileRespositoryImpl';

const httpClient = new AxiosHttpClient(process.env.NEXT_PUBLIC_API_URL || "");
const profileRepo = new ProfileRepositoryImpl(httpClient);

export function useCompleteTalentProfile() {
  console.log("NEXT_PUBLIC_API_URL: ", process.env.NEXT_PUBLIC_API_URL);
  return useMutation({
    mutationFn: async (dto: CompleteTalentProfileDto) => {
      return profileRepo.completeTalentProfile(dto);
    },
  });
}
