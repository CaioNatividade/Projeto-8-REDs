import { useQuery } from '@tanstack/react-query';
import { listarAnos } from '@/services/bncc.service';

export function useAnos() {
  return useQuery({
    queryKey: ['bncc', 'anos'],
    queryFn: listarAnos,
    staleTime: Infinity,
  });
}
