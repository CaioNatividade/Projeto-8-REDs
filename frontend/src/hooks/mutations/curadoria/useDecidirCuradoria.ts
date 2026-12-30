import { useMutation, useQueryClient } from '@tanstack/react-query';
import { registrarDecisaoCuradoria } from '@/services/curadoria.service';
import type { RegistrarDecisaoPayload } from '@/types/recurso';

export function useDecidirCuradoria() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      recursoId,
      payload,
    }: {
      recursoId: string;
      payload: RegistrarDecisaoPayload;
    }) => registrarDecisaoCuradoria(recursoId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['curadoria'] });
      void queryClient.invalidateQueries({ queryKey: ['recursos'] });
      void queryClient.invalidateQueries({ queryKey: ['moderacao'] });
    },
  });
}
