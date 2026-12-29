import type { Usuario } from './usuario';

export interface RespostaAuth {
  accessToken: string;
  usuario: Usuario;
}
