import { useQuery } from '@tanstack/react-query';
import {
  listarRecursosModeracao,
  type FiltrosModeracao,
} from '@/services/moderacao.service';

export function useRecursosModeracao(filtros: FiltrosModeracao) {
  return useQuery({
    queryKey: ['moderacao', 'recursos', filtros],
    queryFn: ({ signal }) => listarRecursosModeracao(filtros, signal),
  });
}
