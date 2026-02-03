import type { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import axios from 'axios';
import { apiConfig } from '@/config/server';
import { ENDPOINTS } from '@/api/endpoints';
import { useTokenStore } from '@/storage/token-store';

let isRefreshing = false;
let failedRequestsQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: AxiosError) => void;
}> = [];

export const applyInterceptors = (client: AxiosInstance) => {
  client.interceptors.request.use((config) => {
    const token = useTokenStore.getState().access_token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (!error.response) {
        return Promise.reject(error);
      }

      const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
      const errorMessage = error.response.data?.message;
      const requestUrl = originalRequest.url || '';

      const isAuthEndpoint = 
        requestUrl.includes(ENDPOINTS.AUTH.SIGN_IN) ||
        requestUrl.includes(ENDPOINTS.AUTH.SIGN_UP) ||
        requestUrl.includes(ENDPOINTS.AUTH.REFRESH_TOKEN) ||
        requestUrl.includes(ENDPOINTS.AUTH.FORGOT_PASSWORD) ||
        requestUrl.includes(ENDPOINTS.AUTH.RESET_PASSWORD);

      if (isAuthEndpoint) {
        return Promise.reject(error);
      }

      if (
        error.response.status === 401 &&
        errorMessage === 'Wrong email or password.'
      ) {
        return Promise.reject(error);
      }

      if (error.response.status === 401 && !originalRequest._retry) {
        const tokenStore = useTokenStore.getState();
        const refreshToken = tokenStore.refresh_token;
        
        if (!refreshToken) {
          useTokenStore.getState().resetTokens();
          const { pathname, search } = window.location;
          sessionStorage.setItem('lastPath', `${pathname}${search}`);
          window.location.href = '/login';
          return Promise.reject(error);
        }

        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedRequestsQueue.push({
              resolve: (token: string) => {
                originalRequest.headers.Authorization = `Bearer ${token}`;
                resolve(client(originalRequest));
              },
              reject,
            });
          });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const { data } = await axios.post<{
            access_token: string;
            refresh_token: string;
            token_type?: string;
          }>(`${apiConfig.baseUrl}${ENDPOINTS.AUTH.REFRESH_TOKEN}`, {
            refresh_token: refreshToken,
          });

          useTokenStore.getState().setTokens({
            access_token: data.access_token,
            refresh_token: data.refresh_token,
            token_type: data.token_type || 'Bearer',
          });

          client.defaults.headers.common['Authorization'] = `Bearer ${data.access_token}`;

          failedRequestsQueue.forEach((pending) => pending.resolve(data.access_token));
          failedRequestsQueue = [];

          originalRequest.headers.Authorization = `Bearer ${data.access_token}`;
          return client(originalRequest);
        } catch (refreshError) {
          failedRequestsQueue.forEach((pending) =>
            pending.reject(refreshError as AxiosError)
          );
          failedRequestsQueue = [];

          useTokenStore.getState().resetTokens();

          const { pathname, search } = window.location;
          sessionStorage.setItem('lastPath', `${pathname}${search}`);
          window.location.href = '/login';
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(error);
    }
  );
};