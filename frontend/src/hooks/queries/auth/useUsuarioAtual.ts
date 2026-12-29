import { useQuery } from '@tanstack/react-query';
import { obterToken } from '@/lib/token';
import { buscarUsuarioAtual } from '@/services/auth.service';

export function useUsuarioAtual() {
  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: buscarUsuarioAtual,
    enabled: Boolean(obterToken()),
    staleTime: 5 * 60_000,
  });
}
