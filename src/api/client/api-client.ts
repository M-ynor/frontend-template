import axios from 'axios';
import { apiConfig } from '@/config/server';
import { applyInterceptors } from './interceptors';

const apiClient = axios.create({
  baseURL: apiConfig.baseUrl,
  headers: {
    Accept: 'application/json',
  },
  withCredentials: true,
  timeout: 60000, 
});

applyInterceptors(apiClient);

export default apiClient;

