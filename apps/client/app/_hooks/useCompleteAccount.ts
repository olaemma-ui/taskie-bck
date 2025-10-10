"use client";

import { AxiosHttpClient } from "../../../../packages/core/network/AxiosHttpClient";
import { useMutation } from "@tanstack/react-query";
import { ProfileRepositoryImpl } from '../../../../packages/core/domain/repositories/profile/ProfileRespositoryImpl';
import { CompleteClientProfileDto } from "../../../../packages/core/domain/entities/complete-client-profile";

const httpClient = new AxiosHttpClient(process.env.NEXT_PUBLIC_API_URL || "");
const profileRepo = new ProfileRepositoryImpl(httpClient);

export function useCompleteClientProfile() {
  console.log("NEXT_PUBLIC_API_URL: ", process.env.NEXT_PUBLIC_API_URL);
  return useMutation({
    mutationFn: async (dto: CompleteClientProfileDto) => {
      return profileRepo.completeClientProfile(dto);
    },
  });
}
