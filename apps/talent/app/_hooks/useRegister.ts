"use client";


import { AxiosHttpClient } from '../../../../packages/core/network/AxiosHttpClient';
import { AuthRepositoryImpl } from '../../../../packages/core/domain/repositories/auth/AuthRepositoryImpl';
import { LoginDto, RegisterDto } from '../../../../packages/core/domain/entities/Auth';
import { useMutation } from '@tanstack/react-query';


const httpClient = new AxiosHttpClient(process.env.NEXT_PUBLIC_API_URL || "");
const authRepo = new AuthRepositoryImpl(httpClient);

export function useRegister() {
  return useMutation({
    mutationFn: async (dto: RegisterDto) => {
      return authRepo.register(dto);
    },
  });
}
