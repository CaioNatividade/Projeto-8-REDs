import { useQuery } from '@tanstack/react-query';
import { listarLicencas } from '@/services/licenca.service';

export function useLicencas() {
  return useQuery({
    queryKey: ['licencas'],
    queryFn: ({ signal }) => listarLicencas(signal),
    staleTime: 10 * 60 * 1000,
  });
}
