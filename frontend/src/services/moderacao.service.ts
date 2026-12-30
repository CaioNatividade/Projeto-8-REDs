import type {
  RecursoCompleto,
  RegistrarOcorrenciaPayload,
  VerificarArquivoPayload,
} from '@/types/recurso';
import { api } from './api';

export interface FiltrosModeracao {
  pendentesVerificacao?: boolean;
  bloqueados?: boolean;
}

export async function listarRecursosModeracao(
  filtros: FiltrosModeracao,
  signal?: AbortSignal,
) {
  const { data } = await api.get<RecursoCompleto[]>('/moderacao/recursos', {
    params: {
      ...(filtros.pendentesVerificacao ? { pendentesVerificacao: 'true' } : {}),
      ...(filtros.bloqueados ? { bloqueados: 'true' } : {}),
    },
    signal,
  });
  return data;
}

export async function registrarOcorrenciaModeracao(
  recursoId: string,
  payload: RegistrarOcorrenciaPayload,
) {
  const { data } = await api.post<RecursoCompleto>(
    `/moderacao/recursos/${recursoId}/ocorrencias`,
    payload,
  );
  return data;
}

export async function verificarArquivoModeracao(
  recursoId: string,
  payload: VerificarArquivoPayload,
) {
  const { data } = await api.patch<RecursoCompleto>(
    `/moderacao/recursos/${recursoId}/verificacao`,
    payload,
  );
  return data;
}
