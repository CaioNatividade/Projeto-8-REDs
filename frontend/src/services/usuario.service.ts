import type { AtualizarPerfilDto, Usuario } from '@/types/usuario';
import { api } from './api';

export async function listarUsuarios() {
  const { data } = await api.get<Usuario[]>('/usuarios');
  return data;
}

export async function atualizarPerfil({ id, perfil }: AtualizarPerfilDto) {
  const { data } = await api.patch<Usuario>(`/usuarios/${id}/perfil`, {
    perfil,
  });
  return data;
}
