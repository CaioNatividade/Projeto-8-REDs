import type {
  CriarRecursoPayload,
  FiltrosRecurso,
  Recurso,
  RecursoCompleto,
} from '@/types/recurso';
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

export async function listarMeusRecursos(signal?: AbortSignal) {
  const { data } = await api.get<RecursoCompleto[]>('/recursos/meus', {
    signal,
  });
  return data;
}

export async function buscarRecurso(id: string, signal?: AbortSignal) {
  const { data } = await api.get<RecursoCompleto>(`/recursos/${id}`, {
    signal,
  });
  return data;
}

export async function criarRecurso(payload: CriarRecursoPayload) {
  const { data } = await api.post<RecursoCompleto>('/recursos', payload);
  return data;
}

export async function excluirRecurso(id: string) {
  const { data } = await api.delete<{ mensagem: string; id: string }>(
    `/recursos/${id}`,
  );
  return data;
}
