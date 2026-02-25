import http from '@/lib/http';
import type { ProductResType, ProductListResType, CreateProductBodyType, UpdateProductBodyType } from '@/schemaValidations/product.schema';
import type { MessageResType } from '@/schemaValidations/common.schema';

const productApiRequest = {
  getAll: () => http.get<ProductListResType>('/products/'),

  getById: (id: string) => http.get<ProductResType>(`/products/${id}`),

  create: (body: CreateProductBodyType) => http.post<ProductResType>('/products', body),

  update: (id: string, body: UpdateProductBodyType) =>
    http.put<ProductResType>(`/products/${id}`, body),

  delete: (id: string) => http.delete<MessageResType>(`/products/${id}`),
};

export default productApiRequest;
