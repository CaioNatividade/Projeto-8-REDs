import { useMutation, useQueryClient } from '@tanstack/react-query';
import { atualizarPerfil } from '@/services/usuario.service';

export function useAtualizarPerfil() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: atualizarPerfil,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['usuarios'] }),
        queryClient.invalidateQueries({ queryKey: ['auth', 'me'] }),
      ]),
  });
}
