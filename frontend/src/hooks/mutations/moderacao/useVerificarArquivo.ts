import { useMutation, useQueryClient } from '@tanstack/react-query';
import { verificarArquivoModeracao } from '@/services/moderacao.service';
import type { VerificarArquivoPayload } from '@/types/recurso';

export function useVerificarArquivo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      recursoId,
      payload,
    }: {
      recursoId: string;
      payload: VerificarArquivoPayload;
    }) => verificarArquivoModeracao(recursoId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['moderacao'] });
      void queryClient.invalidateQueries({ queryKey: ['curadoria'] });
      void queryClient.invalidateQueries({ queryKey: ['recursos'] });
    },
  });
}
