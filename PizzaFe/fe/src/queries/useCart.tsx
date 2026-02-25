import { useMutation, useQuery } from '@tanstack/react-query';
import cartApiRequest from '@/apiRequests/cart';
import type { AddCartItemBodyType, UpdateCartItemBodyType } from '@/schemaValidations/cart.schema';

export const useCart = () => {
  return useQuery({
    queryKey: ['cart'],
    queryFn: cartApiRequest.get,
  });
};

export const useAddCartItemMutation = () => {
  return useMutation({
    mutationFn: (body: AddCartItemBodyType) => cartApiRequest.addItem(body),
  });
};

export const useUpdateCartItemMutation = () => {
  return useMutation({
    mutationFn: ({ itemId, body }: { itemId: string; body: UpdateCartItemBodyType }) =>
      cartApiRequest.updateItem(itemId, body),
  });
};

export const useRemoveCartItemMutation = () => {
  return useMutation({
    mutationFn: (itemId: string) => cartApiRequest.removeItem(itemId),
  });
};

export const useClearCartMutation = () => {
  return useMutation({
    mutationFn: cartApiRequest.clear,
  });
};
