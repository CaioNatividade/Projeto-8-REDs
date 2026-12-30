export const PERFIS = ['DOCENTE', 'CURADOR', 'MODERADOR', 'ADMIN'] as const;

export type PerfilUsuario = (typeof PERFIS)[number];

export const ROTULO_PERFIL: Record<PerfilUsuario, string> = {
  DOCENTE: 'Docente',
  CURADOR: 'Curador pedagógico',
  MODERADOR: 'Moderador',
  ADMIN: 'Administrador',
};

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  perfil: PerfilUsuario;
}

export interface AtualizarPerfilDto {
  id: string;
  perfil: PerfilUsuario;
}
