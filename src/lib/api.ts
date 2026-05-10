import axios from 'axios';

const N8N_BASE_URL = import.meta.env.VITE_N8N_BASE_URL || 'https://n8n.himayrob.com/webhook';
const ADMIN_TOKEN = import.meta.env.VITE_ADMIN_TOKEN || '';

export const api = axios.create({
  baseURL: N8N_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ecoa_token') || ADMIN_TOKEN;
  if (token) {
    config.headers['x-admin-token'] = token;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('ecoa_token');
      localStorage.removeItem('ecoa_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);