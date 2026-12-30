import axios, { isAxiosError } from 'axios';
import { encerrarSessao, obterToken } from '@/lib/token';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { Accept: 'application/json' },
  timeout: 15_000,
});

api.interceptors.request.use((config) => {
  const token = obterToken();
  if (token) config.headers.set('Authorization', `Bearer ${token}`);
  return config;
});

api.interceptors.response.use(undefined, (erro: unknown) => {
  // Sem Authorization, o 401 é só senha incorreta no login.
  if (
    isAxiosError(erro) &&
    erro.response?.status === 401 &&
    erro.config?.headers.has('Authorization')
  ) {
    encerrarSessao('/entrar?sessao=expirada');
  }
  return Promise.reject(erro);
});
