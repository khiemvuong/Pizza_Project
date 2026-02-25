import http from '@/lib/http';
import type { OrderResType, OrderListResType, CreateOrderBodyType, UpdateOrderStatusBodyType } from '@/schemaValidations/order.schema';
import type { MessageResType } from '@/schemaValidations/common.schema';

const orderApiRequest = {
  getAll: (params?: { customer_id?: string; status?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.customer_id) searchParams.append('customer_id', params.customer_id);
    if (params?.status) searchParams.append('status', params.status);
    const query = searchParams.toString();
    return http.get<OrderListResType>(`/orders${query ? `?${query}` : ''}`);
  },

  getById: (id: string) => http.get<OrderResType>(`/orders/${id}`),

  create: (body: CreateOrderBodyType) => http.post<OrderResType>('/orders', body),

  updateStatus: (id: string, body: UpdateOrderStatusBodyType) =>
    http.put<OrderResType>(`/orders/${id}`, body),

  delete: (id: string) => http.delete<MessageResType>(`/orders/${id}`),
};

export default orderApiRequest;
