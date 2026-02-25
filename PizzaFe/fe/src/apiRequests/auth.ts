import http from '@/lib/http';
import type { LoginBodyType, LoginResType, LogoutBodyType, RefreshTokenBodyType, RefreshTokenResType } from '@/schemaValidations/auth.schema';
import type { MessageResType } from '@/schemaValidations/common.schema';

const authApiRequest = {
  login: (body: LoginBodyType) => http.post<LoginResType>('/auth/login', body),

  logout: (body: LogoutBodyType) => http.post<MessageResType>('/auth/logout', body),

  refreshToken: (body: RefreshTokenBodyType) =>
    http.post<RefreshTokenResType>('/auth/refresh-token', body),
};

export default authApiRequest;
