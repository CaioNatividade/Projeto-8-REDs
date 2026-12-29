import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { listarRecursos } from '@/services/recurso.service';
import type { FiltrosRecurso } from '@/types/recurso';

export function useRecursos(filtros: FiltrosRecurso) {
  return useQuery({
    queryKey: ['recursos', filtros],
    queryFn: ({ signal }) => listarRecursos(filtros, signal),
    placeholderData: keepPreviousData,
  });
}
