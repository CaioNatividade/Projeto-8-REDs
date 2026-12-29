import type { FiltrosRecurso, Recurso } from '@/types/recurso';
import { api } from './api';

export async function listarRecursos(
  filtros: FiltrosRecurso,
  signal?: AbortSignal,
) {
  const { data } = await api.get<Recurso[]>('/recursos', {
    params: filtros,
    signal,
  });
  return data;
}
