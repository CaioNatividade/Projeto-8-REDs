import { useQuery } from '@tanstack/react-query';
import { listarMeusRecursos } from '@/services/recurso.service';

export function useMeusRecursos() {
  return useQuery({
    queryKey: ['recursos', 'meus'],
    queryFn: ({ signal }) => listarMeusRecursos(signal),
  });
}
