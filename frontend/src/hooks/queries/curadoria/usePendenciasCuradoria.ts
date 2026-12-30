import { useQuery } from '@tanstack/react-query';
import { listarPendenciasCuradoria } from '@/services/curadoria.service';

export function usePendenciasCuradoria() {
  return useQuery({
    queryKey: ['curadoria', 'pendencias'],
    queryFn: ({ signal }) => listarPendenciasCuradoria(signal),
  });
}
