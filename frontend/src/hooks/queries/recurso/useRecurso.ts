import { useQuery } from '@tanstack/react-query';
import { buscarRecurso } from '@/services/recurso.service';

export function useRecurso(id?: string) {
  return useQuery({
    queryKey: ['recursos', 'detalhe', id],
    queryFn: ({ signal }) => buscarRecurso(id!, signal),
    enabled: Boolean(id),
  });
}
