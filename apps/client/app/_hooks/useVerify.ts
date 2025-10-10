"use client";

import { useMutation } from "@tanstack/react-query";
import { AuthRepositoryImpl } from "../../../../packages/core/domain/repositories/auth/AuthRepositoryImpl";
import { AxiosHttpClient } from "../../../../packages/core/network/AxiosHttpClient";
import { HttpResponse } from "../../../../packages/core/network/HttpResponse";
import {
  VerificationResponse,
  VerifyOtpDto,
} from "../../../../packages/core/domain/entities/Auth";
import { LocalStorageKeys } from "../../../../packages/core/localstorage/local_storage_keys";

export function useVerifyOtp() {
  return useMutation<HttpResponse<VerificationResponse>, Error, VerifyOtpDto>({
    mutationFn: (dto) => {
      let token: string | null = null;
      if (typeof window !== "undefined") {
        token = localStorage.getItem(LocalStorageKeys.VERIFICATION_TOKEN);
      }

      const httpClient = new AxiosHttpClient(
        process.env.NEXT_PUBLIC_API_URL || "",
        {
          authorization: `Bearer ${token ?? ''}`,
        } 
      );
      const authRepo = new AuthRepositoryImpl(httpClient);

      return authRepo.verifyOtp(dto);
    },
  });
}
