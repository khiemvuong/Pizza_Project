import { useMutation } from '@tanstack/react-query';
import authApiRequest from '@/apiRequests/auth';
import type { LoginBodyType } from '@/schemaValidations/auth.schema';

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: (body: LoginBodyType) => authApiRequest.login(body),
  });
};

export const useLogoutMutation = () => {
  return useMutation({
    mutationFn: ({ refreshToken }: { refreshToken: string }) =>
      authApiRequest.logout({ refreshToken }),
  });
};
