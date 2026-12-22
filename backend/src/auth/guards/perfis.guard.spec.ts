import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PerfilUsuario } from '@prisma/client';
import { describe, expect, it } from 'vitest';
import { PerfisGuard } from './perfis.guard.js';

function criarContexto(perfil?: PerfilUsuario): ExecutionContext {
  return {
    getHandler: () => ({}),
    getClass: () => ({}),
    switchToHttp: () => ({
      getRequest: () => ({
        user: perfil ? { sub: '1', email: 'a@b.c', nome: 'Teste', perfil } : undefined,
      }),
    }),
  } as unknown as ExecutionContext;
}

describe('PerfisGuard', () => {
  it('permite acesso quando o usuário possui o perfil exigido', () => {
    const reflector = {
      getAllAndOverride: () => [PerfilUsuario.ADMIN],
    } as unknown as Reflector;
    const guard = new PerfisGuard(reflector);

    expect(guard.canActivate(criarContexto(PerfilUsuario.ADMIN))).toBe(true);
  });

  it('bloqueia acesso quando o usuário não possui o perfil exigido', () => {
    const reflector = {
      getAllAndOverride: () => [PerfilUsuario.ADMIN],
    } as unknown as Reflector;
    const guard = new PerfisGuard(reflector);

    expect(() =>
      guard.canActivate(criarContexto(PerfilUsuario.DOCENTE)),
    ).toThrow(ForbiddenException);
  });
});
