import type {
  RecursoCompleto,
  RegistrarDecisaoPayload,
} from '@/types/recurso';
import { api } from './api';

export async function listarPendenciasCuradoria(signal?: AbortSignal) {
  const { data } = await api.get<RecursoCompleto[]>('/curadoria/pendencias', {
    signal,
  });
  return data;
}

export async function registrarDecisaoCuradoria(
  recursoId: string,
  payload: RegistrarDecisaoPayload,
) {
  const { data } = await api.post<RecursoCompleto>(
    `/curadoria/recursos/${recursoId}/decisoes`,
    payload,
  );
  return data;
}
