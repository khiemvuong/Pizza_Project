import http from '@/lib/http';
import type { VoucherResType, VoucherListResType, CreateVoucherBodyType, UpdateVoucherBodyType } from '@/schemaValidations/voucher.schema';
import type { MessageResType } from '@/schemaValidations/common.schema';

const voucherApiRequest = {
  getAll: () => http.get<VoucherListResType>('/vouchers/'),

  getById: (id: string) => http.get<VoucherResType>(`/vouchers/${id}`),

  create: (body: CreateVoucherBodyType) => http.post<VoucherResType>('/vouchers', body),

  update: (id: string, body: UpdateVoucherBodyType) =>
    http.put<VoucherResType>(`/vouchers/${id}`, body),

  delete: (id: string) => http.delete<MessageResType>(`/vouchers/${id}`),

  validate: (code: string) => http.post<VoucherResType>('/vouchers/validate', { code }),
};

export default voucherApiRequest;
