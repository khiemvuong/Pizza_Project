import { useMutation, useQuery } from '@tanstack/react-query';
import productApiRequest from '@/apiRequests/product';
import type { CreateProductBodyType, UpdateProductBodyType } from '@/schemaValidations/product.schema';

export const useProductList = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: productApiRequest.getAll,
  });
};

export const useProductById = ({ id, enabled }: { id: string; enabled?: boolean }) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productApiRequest.getById(id),
    enabled,
  });
};

export const useCreateProductMutation = () => {
  return useMutation({
    mutationFn: (body: CreateProductBodyType) => productApiRequest.create(body),
  });
};

export const useUpdateProductMutation = () => {
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateProductBodyType }) =>
      productApiRequest.update(id, body),
  });
};

export const useDeleteProductMutation = () => {
  return useMutation({
    mutationFn: (id: string) => productApiRequest.delete(id),
  });
};
