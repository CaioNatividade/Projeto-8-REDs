import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PerfilUsuario } from '@prisma/client';
import { PERFIS_KEY } from '../decorators/perfis.decorator.js';
import { UsuarioAutenticado } from '../decorators/usuario-atual.decorator.js';

@Injectable()
export class PerfisGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const perfisExigidos = this.reflector.getAllAndOverride<PerfilUsuario[]>(
      PERFIS_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!perfisExigidos || perfisExigidos.length === 0) {
      return true;
    }

    const request = context
      .switchToHttp()
      .getRequest<{ user?: UsuarioAutenticado }>();

    if (!request.user || !perfisExigidos.includes(request.user.perfil)) {
      throw new ForbiddenException(
        'Perfil sem permissão para executar esta operação.',
      );
    }

    return true;
  }
}
