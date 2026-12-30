import { useMutation, useQueryClient } from '@tanstack/react-query';
import { criarRecurso } from '@/services/recurso.service';

export function useCriarRecurso() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: criarRecurso,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['recursos'] });
      void queryClient.invalidateQueries({ queryKey: ['curadoria'] });
      void queryClient.invalidateQueries({ queryKey: ['moderacao'] });
    },
  });
}
