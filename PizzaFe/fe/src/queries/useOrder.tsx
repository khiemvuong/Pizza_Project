import { useMutation, useQuery } from '@tanstack/react-query';
import orderApiRequest from '@/apiRequests/order';
import type { CreateOrderBodyType, UpdateOrderStatusBodyType } from '@/schemaValidations/order.schema';

export const useOrderList = (params?: { customer_id?: string; status?: string }) => {
  return useQuery({
    queryKey: ['orders', params],
    queryFn: () => orderApiRequest.getAll(params),
  });
};

export const useOrderById = ({ id, enabled }: { id: string; enabled?: boolean }) => {
  return useQuery({
    queryKey: ['order', id],
    queryFn: () => orderApiRequest.getById(id),
    enabled,
  });
};

export const useCreateOrderMutation = () => {
  return useMutation({
    mutationFn: (body: CreateOrderBodyType) => orderApiRequest.create(body),
  });
};

export const useUpdateOrderStatusMutation = () => {
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateOrderStatusBodyType }) =>
      orderApiRequest.updateStatus(id, body),
  });
};

export const useDeleteOrderMutation = () => {
  return useMutation({
    mutationFn: (id: string) => orderApiRequest.delete(id),
  });
};
