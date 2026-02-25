import http from '@/lib/http';
import type { MenuResType, MenuListResType, CreateMenuBodyType, UpdateMenuBodyType } from '@/schemaValidations/menu.schema';
import type { MessageResType } from '@/schemaValidations/common.schema';

const menuApiRequest = {
  getAll: () => http.get<MenuListResType>('/menus/'),

  getById: (id: string) => http.get<MenuResType>(`/menus/${id}`),

  create: (body: CreateMenuBodyType) => http.post<MenuResType>('/menus', body),

  update: (id: string, body: UpdateMenuBodyType) => http.put<MenuResType>(`/menus/${id}`, body),

  delete: (id: string) => http.delete<MessageResType>(`/menus/${id}`),
};

export default menuApiRequest;
