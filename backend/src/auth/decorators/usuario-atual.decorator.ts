import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { PerfilUsuario } from '@prisma/client';

export interface UsuarioAutenticado {
  sub: string;
  email: string;
  nome: string;
  perfil: PerfilUsuario;
}

export const UsuarioAtual = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): UsuarioAutenticado => {
    const request = ctx
      .switchToHttp()
      .getRequest<{ user: UsuarioAutenticado }>();
    return request.user;
  },
);
