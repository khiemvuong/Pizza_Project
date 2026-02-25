import { useMutation, useQuery } from '@tanstack/react-query';
import menuApiRequest from '@/apiRequests/menu';
import type { CreateMenuBodyType, UpdateMenuBodyType } from '@/schemaValidations/menu.schema';

export const useMenuList = () => {
  return useQuery({
    queryKey: ['menus'],
    queryFn: menuApiRequest.getAll,
  });
};

export const useMenuById = ({ id, enabled }: { id: string; enabled?: boolean }) => {
  return useQuery({
    queryKey: ['menu', id],
    queryFn: () => menuApiRequest.getById(id),
    enabled,
  });
};

export const useCreateMenuMutation = () => {
  return useMutation({
    mutationFn: (body: CreateMenuBodyType) => menuApiRequest.create(body),
  });
};

export const useUpdateMenuMutation = () => {
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateMenuBodyType }) =>
      menuApiRequest.update(id, body),
  });
};

export const useDeleteMenuMutation = () => {
  return useMutation({
    mutationFn: (id: string) => menuApiRequest.delete(id),
  });
};
