import { useMutation, useQueryClient } from '@tanstack/react-query';
import { registrarOcorrenciaModeracao } from '@/services/moderacao.service';
import type { RegistrarOcorrenciaPayload } from '@/types/recurso';

export function useRegistrarOcorrencia() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      recursoId,
      payload,
    }: {
      recursoId: string;
      payload: RegistrarOcorrenciaPayload;
    }) => registrarOcorrenciaModeracao(recursoId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['moderacao'] });
      void queryClient.invalidateQueries({ queryKey: ['recursos'] });
    },
  });
}
