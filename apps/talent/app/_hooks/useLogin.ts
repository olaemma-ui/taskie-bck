"use client";

import { AxiosHttpClient } from "../../../../packages/core/network/AxiosHttpClient";
import { AuthRepositoryImpl } from "../../../../packages/core/domain/repositories/auth/AuthRepositoryImpl";
import { LoginDto } from "../../../../packages/core/domain/entities/Auth";
import { useMutation } from "@tanstack/react-query";

const httpClient = new AxiosHttpClient(process.env.NEXT_PUBLIC_API_URL || "");
const authRepo = new AuthRepositoryImpl(httpClient);

export function useLogin() {
  console.log("NEXT_PUBLIC_API_URL: ", process.env.NEXT_PUBLIC_API_URL);
  return useMutation({
    mutationFn: async (dto: LoginDto) => {
      return authRepo.login(dto);
    },
  });
}
