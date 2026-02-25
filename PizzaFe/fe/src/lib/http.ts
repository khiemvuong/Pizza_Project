import { API_BASE_URL } from '@/configs/constants';
import { useAuthStore } from '@/store/authStore';

type CustomOptions = RequestInit & {
  baseUrl?: string;
};

const request = async <Response>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  url: string,
  options?: CustomOptions
) => {
  const body = options?.body ? (options.body instanceof FormData ? options.body : JSON.stringify(options.body)) : undefined;

  const baseHeaders: Record<string, string> =
    body instanceof FormData ? {} : { 'Content-Type': 'application/json' };

  // Auto-attach access token from auth store
  const accessToken = useAuthStore.getState().accessToken;
  if (accessToken) {
    baseHeaders['Authorization'] = `Bearer ${accessToken}`;
  }

  const baseUrl = options?.baseUrl ?? API_BASE_URL;

  const fullUrl = url.startsWith('/') ? `${baseUrl}${url}` : `${baseUrl}/${url}`;

  const res = await fetch(fullUrl, {
    ...options,
    headers: {
      ...baseHeaders,
      ...options?.headers,
    } as Record<string, string>,
    body,
    method,
  });

  const payload: Response = await res.json();

  if (!res.ok) {
    throw payload;
  }

  return payload;
};

const http = {
  get<Response>(url: string, options?: Omit<CustomOptions, 'body'>) {
    return request<Response>('GET', url, options);
  },
  post<Response>(url: string, body: unknown, options?: Omit<CustomOptions, 'body'>) {
    return request<Response>('POST', url, { ...options, body: body as BodyInit });
  },
  put<Response>(url: string, body: unknown, options?: Omit<CustomOptions, 'body'>) {
    return request<Response>('PUT', url, { ...options, body: body as BodyInit });
  },
  delete<Response>(url: string, options?: Omit<CustomOptions, 'body'>) {
    return request<Response>('DELETE', url, options);
  },
};

export default http;
