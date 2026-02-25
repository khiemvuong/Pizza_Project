import http from '@/lib/http';
import type { CartResType, AddCartItemBodyType, UpdateCartItemBodyType } from '@/schemaValidations/cart.schema';
import type { MessageResType } from '@/schemaValidations/common.schema';

const cartApiRequest = {
  get: () => http.get<CartResType>('/cart/'),

  addItem: (body: AddCartItemBodyType) => http.post<CartResType>('/cart/items', body),

  updateItem: (itemId: string, body: UpdateCartItemBodyType) =>
    http.put<CartResType>(`/cart/items/${itemId}`, body),

  removeItem: (itemId: string) => http.delete<CartResType>(`/cart/items/${itemId}`),

  clear: () => http.delete<MessageResType>('/cart/'),
};

export default cartApiRequest;
