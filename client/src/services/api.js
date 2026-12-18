import axios from 'axios';

const rawApiEnv = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
const normalizedApiHost = rawApiEnv
  ? rawApiEnv.startsWith('/') || /^https?:\/\//i.test(rawApiEnv)
    ? rawApiEnv
    : `https://${rawApiEnv}`
  : '';

export const API_BASE_URL = normalizedApiHost
  ? normalizedApiHost.endsWith('/api/v1')
    ? normalizedApiHost
    : `${normalizedApiHost}/api/v1`
  : '/api/v1';

export const BACKEND_ORIGIN = normalizedApiHost ? normalizedApiHost.replace(/\/api\/v1$/, '') : '';

export const resolveBackendUrl = (url) => {
  if (!url || typeof url !== 'string') return url;
  if (/^(https?:)?\/\//i.test(url) || url.startsWith('data:') || url.startsWith('blob:')) {
    return url;
  }
  if (BACKEND_ORIGIN && (url.startsWith('/api') || url.startsWith('/uploads'))) {
    return `${BACKEND_ORIGIN}${url}`;
  }
  return url;
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('heritage360_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response error handler
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      if (localStorage.getItem('heritage360_token')) {
        localStorage.removeItem('heritage360_token');
        localStorage.removeItem('heritage360_user');
      }
    }
    return Promise.reject(error);
  }
);

export default api;

