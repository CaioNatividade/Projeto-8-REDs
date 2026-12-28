import { BadRequestException, NotFoundException } from '@nestjs/common';
import { PerfilUsuario } from '@prisma/client';
import { describe, expect, it, vi } from 'vitest';
import { UsuariosService } from './usuarios.service.js';

describe('UsuariosService', () => {
  it('bloqueia remoção do último administrador ativo', async () => {
    const prismaMock = {
      usuario: {
        findUnique: vi.fn().mockResolvedValue({
          id: 'u1',
          perfil: PerfilUsuario.ADMIN,
        }),
        count: vi.fn().mockResolvedValue(1),
        update: vi.fn(),
      },
    };

    const service = new UsuariosService(prismaMock as never);

    await expect(
      service.atualizarPerfil('u1', PerfilUsuario.DOCENTE),
    ).rejects.toThrow(BadRequestException);
    expect(prismaMock.usuario.update).not.toHaveBeenCalled();
  });

  it('permite alterar perfil de docente para moderador', async () => {
    const atualizado = {
      id: 'u2',
      nome: 'Henrique',
      email: 'henrique@rede.local',
      perfil: PerfilUsuario.MODERADOR,
    };

    const prismaMock = {
      usuario: {
        findUnique: vi.fn().mockResolvedValue({
          id: 'u2',
          perfil: PerfilUsuario.DOCENTE,
        }),
        count: vi.fn(),
        update: vi.fn().mockResolvedValue(atualizado),
      },
    };

    const service = new UsuariosService(prismaMock as never);
    const resultado = await service.atualizarPerfil(
      'u2',
      PerfilUsuario.MODERADOR,
    );

    expect(resultado).toEqual(atualizado);
    expect(prismaMock.usuario.update).toHaveBeenCalledTimes(1);
  });

  it('retorna 404 quando usuário não existe', async () => {
    const prismaMock = {
      usuario: {
        findUnique: vi.fn().mockResolvedValue(null),
      },
    };

    const service = new UsuariosService(prismaMock as never);

    await expect(
      service.atualizarPerfil('inexistente', PerfilUsuario.CURADOR),
    ).rejects.toThrow(NotFoundException);
  });
});
