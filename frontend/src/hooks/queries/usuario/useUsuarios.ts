import { useQuery } from '@tanstack/react-query';
import { listarUsuarios } from '@/services/usuario.service';

export function useUsuarios() {
  return useQuery({ queryKey: ['usuarios'], queryFn: listarUsuarios });
}
