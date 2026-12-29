import { useQueryClient } from '@tanstack/react-query';
import { salvarToken } from '@/lib/token';
import type { RespostaAuth } from '@/types/auth';

/** Passo comum ao login e ao cadastro: ambos já devolvem token e usuário. */
export function useIniciarSessao() {
  const queryClient = useQueryClient();

  return ({ accessToken, usuario }: RespostaAuth) => {
    salvarToken(accessToken);
    queryClient.setQueryData(['auth', 'me'], usuario);
  };
}
