import { useMutation } from '@tanstack/react-query';
import { entrar } from '@/services/auth.service';
import { useIniciarSessao } from './useIniciarSessao';

export function useLogin() {
  const iniciarSessao = useIniciarSessao();

  return useMutation({ mutationFn: entrar, onSuccess: iniciarSessao });
}
