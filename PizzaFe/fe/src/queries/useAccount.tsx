import { useMutation, useQuery } from '@tanstack/react-query';
import accountApiRequest from '@/apiRequests/account';
import type { UpdateMeBodyType, ChangePasswordBodyType } from '@/schemaValidations/account.schema';

export const useAccountMe = () => {
  return useQuery({
    queryKey: ['account-me'],
    queryFn: accountApiRequest.me,
  });
};

export const useUpdateMeMutation = () => {
  return useMutation({
    mutationFn: (body: UpdateMeBodyType) => accountApiRequest.updateMe(body),
  });
};

export const useChangePasswordMutation = () => {
  return useMutation({
    mutationFn: (body: ChangePasswordBodyType) => accountApiRequest.changePassword(body),
  });
};

export const useAccountList = () => {
  return useQuery({
    queryKey: ['accounts'],
    queryFn: accountApiRequest.getAll,
  });
};

export const useAccountById = ({ id, enabled }: { id: string; enabled?: boolean }) => {
  return useQuery({
    queryKey: ['account', id],
    queryFn: () => accountApiRequest.getById(id),
    enabled,
  });
};

export const useDeleteAccountMutation = () => {
  return useMutation({
    mutationFn: (id: string) => accountApiRequest.delete(id),
  });
};
