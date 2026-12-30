import type { Licenca } from '@/types/recurso';
import { api } from './api';

export async function listarLicencas(signal?: AbortSignal) {
  const { data } = await api.get<Licenca[]>('/licencas', { signal });
  return data;
}
