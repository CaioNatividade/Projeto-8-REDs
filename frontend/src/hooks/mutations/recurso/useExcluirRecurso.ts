import { useMutation, useQueryClient } from '@tanstack/react-query';
import { excluirRecurso } from '@/services/recurso.service';

export function useExcluirRecurso() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: excluirRecurso,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['recursos'] });
      void queryClient.invalidateQueries({ queryKey: ['curadoria'] });
      void queryClient.invalidateQueries({ queryKey: ['moderacao'] });
    },
  });
}
