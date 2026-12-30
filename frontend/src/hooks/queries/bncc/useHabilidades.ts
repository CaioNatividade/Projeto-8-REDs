import { useQuery } from '@tanstack/react-query';
import { buscarHabilidades } from '@/services/bncc.service';
import type { FiltrosHabilidade } from '@/types/bncc';

export const MINIMO_CARACTERES = 2;

export function useHabilidades({ termo, componente }: FiltrosHabilidade) {
  return useQuery({
    queryKey: ['bncc', 'habilidades', { termo, componente }],
    queryFn: ({ signal }) => buscarHabilidades({ termo, componente }, signal),
    enabled: termo.length >= MINIMO_CARACTERES,
    staleTime: 5 * 60_000,
  });
}
