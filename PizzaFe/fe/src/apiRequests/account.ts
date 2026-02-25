import http from '@/lib/http';
import type { AccountResType, AccountListResType, UpdateMeBodyType, ChangePasswordBodyType } from '@/schemaValidations/account.schema';
import type { MessageResType } from '@/schemaValidations/common.schema';

const accountApiRequest = {
  me: () => http.get<AccountResType>('/accounts/me'),

  updateMe: (body: UpdateMeBodyType) => http.put<AccountResType>('/accounts/me', body),

  changePassword: (body: ChangePasswordBodyType) =>
    http.put<MessageResType>('/accounts/change-password', body),

  getAll: () => http.get<AccountListResType>('/accounts/'),

  getById: (id: string) => http.get<AccountResType>(`/accounts/detail/${id}`),

  delete: (id: string) => http.delete<MessageResType>(`/accounts/detail/${id}`),
  create: (body: { username: string; email: string; password: string; role?: string }) =>
    http.post<AccountResType>('/accounts/', body),

  update: (id: string, body: Partial<{ username: string; email: string; role: string; avatar: string }>) =>
    http.put<AccountResType>(`/accounts/detail/${id}`, body),};

export default accountApiRequest;
