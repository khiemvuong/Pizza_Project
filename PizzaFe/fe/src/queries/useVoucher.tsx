import { useMutation, useQuery } from '@tanstack/react-query';
import voucherApiRequest from '@/apiRequests/voucher';
import type { CreateVoucherBodyType, UpdateVoucherBodyType } from '@/schemaValidations/voucher.schema';

export const useVoucherList = () => {
  return useQuery({
    queryKey: ['vouchers'],
    queryFn: voucherApiRequest.getAll,
  });
};

export const useVoucherById = ({ id, enabled }: { id: string; enabled?: boolean }) => {
  return useQuery({
    queryKey: ['voucher', id],
    queryFn: () => voucherApiRequest.getById(id),
    enabled,
  });
};

export const useCreateVoucherMutation = () => {
  return useMutation({
    mutationFn: (body: CreateVoucherBodyType) => voucherApiRequest.create(body),
  });
};

export const useUpdateVoucherMutation = () => {
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateVoucherBodyType }) =>
      voucherApiRequest.update(id, body),
  });
};

export const useDeleteVoucherMutation = () => {
  return useMutation({
    mutationFn: (id: string) => voucherApiRequest.delete(id),
  });
};

export const useValidateVoucherMutation = () => {
  return useMutation({
    mutationFn: (code: string) => voucherApiRequest.validate(code),
  });
};
