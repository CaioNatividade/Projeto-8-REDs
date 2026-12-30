import type { CadastroDto, LoginDto } from '@/schemas/auth.schema';
import type { RespostaAuth } from '@/types/auth';
import type { Usuario } from '@/types/usuario';
import { api } from './api';

export async function entrar(dto: LoginDto) {
  const { data } = await api.post<RespostaAuth>('/auth/login', dto);
  return data;
}

export async function cadastrar(dto: CadastroDto) {
  const { data } = await api.post<RespostaAuth>('/auth/cadastro', dto);
  return data;
}

export async function buscarUsuarioAtual() {
  const { data } = await api.get<Usuario>('/auth/me');
  return data;
}
