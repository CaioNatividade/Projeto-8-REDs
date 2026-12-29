import { useQuery } from '@tanstack/react-query';
import { listarComponentes } from '@/services/bncc.service';

export function useComponentes() {
  return useQuery({
    queryKey: ['bncc', 'componentes'],
    queryFn: listarComponentes,
    staleTime: Infinity,
  });
}
