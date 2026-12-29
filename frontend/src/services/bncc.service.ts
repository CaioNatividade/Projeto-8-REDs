import type {
  AnoEscolar,
  ComponenteCurricular,
  FiltrosHabilidade,
  HabilidadeBncc,
} from '@/types/bncc';
import { api } from './api';

export async function buscarHabilidades(
  { termo, componente }: FiltrosHabilidade,
  signal?: AbortSignal,
) {
  const { data } = await api.get<HabilidadeBncc[]>('/bncc/habilidades', {
    params: { q: termo, componente },
    signal,
  });
  return data;
}

export async function listarComponentes() {
  const { data } = await api.get<ComponenteCurricular[]>('/bncc/componentes');
  return data;
}

export async function listarAnos() {
  const { data } = await api.get<AnoEscolar[]>('/bncc/anos');
  return data;
}
