import { useMutation } from '@tanstack/react-query';
import { cadastrar } from '@/services/auth.service';
import { useIniciarSessao } from './useIniciarSessao';

export function useCadastro() {
  const iniciarSessao = useIniciarSessao();

  return useMutation({ mutationFn: cadastrar, onSuccess: iniciarSessao });
}
