import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import {
  OrigemMaterial,
  PerfilUsuario,
  StatusCuradoria,
  StatusVerificacao,
  TipoMidia,
} from '@prisma/client';
import { describe, expect, it, vi } from 'vitest';
import { RecursosService } from './recursos.service.js';

describe('RecursosService', () => {
  it('rejeita origem LINK sem urlExterna ou com chaveStorage preenchida', async () => {
    const service = new RecursosService({} as never);

    await expect(
      service.criar('u1', {
        titulo: 'Teste',
        descricao: 'Descrição válida para teste.',
        tipoMidia: TipoMidia.JOGO,
        licencaId: 'l1',
        origem: OrigemMaterial.LINK,
        habilidadeCodigos: ['EF06HI07'],
      }),
    ).rejects.toThrow(BadRequestException);

    await expect(
      service.criar('u1', {
        titulo: 'Teste',
        descricao: 'Descrição válida para teste.',
        tipoMidia: TipoMidia.JOGO,
        licencaId: 'l1',
        origem: OrigemMaterial.LINK,
        urlExterna: 'https://exemplo.edu.br/x',
        chaveStorage: 'reds/x.pdf',
        habilidadeCodigos: ['EF06HI07'],
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('cria recurso ARQUIVO em transação com status PENDENTE e verificação PENDENTE', async () => {
    const createMock = vi.fn().mockResolvedValue({
      id: 'r1',
      statusCuradoria: StatusCuradoria.PENDENTE,
      material: { tamanhoBytes: BigInt(1024) },
    });
    const prismaMock = {
      licenca: { findUnique: vi.fn().mockResolvedValue({ id: 'l1' }) },
      habilidadeBncc: {
        findMany: vi.fn().mockResolvedValue([{ id: 'h1', codigo: 'EF06CI05' }]),
      },
      $transaction: vi.fn(async (cb: (tx: unknown) => unknown) =>
        cb({ recurso: { create: createMock } }),
      ),
    };

    const service = new RecursosService(prismaMock as never);
    const criado = await service.criar('u1', {
      titulo: 'Plano de Aula: Água',
      descricao: 'Sequência completa para o 6º ano.',
      tipoMidia: TipoMidia.PDF,
      licencaId: 'l1',
      origem: OrigemMaterial.ARQUIVO,
      chaveStorage: 'reds/2026/agua.pdf',
      tamanhoBytes: 1024,
      habilidadeCodigos: [' ef06ci05 ', 'EF06CI05'],
    });

    expect(criado.material?.tamanhoBytes).toBe(1024);
    expect(createMock).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          autorId: 'u1',
          statusCuradoria: StatusCuradoria.PENDENTE,
          bloqueadoModeracao: false,
          material: {
            create: expect.objectContaining({
              origem: OrigemMaterial.ARQUIVO,
              chaveStorage: 'reds/2026/agua.pdf',
              urlExterna: null,
              statusVerificacao: StatusVerificacao.PENDENTE,
            }),
          },
          habilidades: {
            create: [{ habilidadeId: 'h1' }],
          },
        }),
      }),
    );
  });

  it('oculta recurso não publicado para visitantes sem permissão', async () => {
    const prismaMock = {
      recurso: {
        findUnique: vi.fn().mockResolvedValue({
          id: 'r1',
          autorId: 'u1',
          statusCuradoria: StatusCuradoria.PENDENTE,
          bloqueadoModeracao: false,
          material: {
            origem: OrigemMaterial.LINK,
            statusVerificacao: StatusVerificacao.NAO_APLICAVEL,
            tamanhoBytes: null,
          },
        }),
      },
    };

    const service = new RecursosService(prismaMock as never);
    await expect(service.buscarPorId('r1')).rejects.toThrow(NotFoundException);
    await expect(
      service.buscarPorId('r1', {
        sub: 'u2',
        email: 'outro@rede.local',
        nome: 'Outro',
        perfil: PerfilUsuario.DOCENTE,
      }),
    ).rejects.toThrow(NotFoundException);
  });

  it('bloqueia exclusão por usuário que não é autor nem admin', async () => {
    const prismaMock = {
      recurso: {
        findUnique: vi.fn().mockResolvedValue({ id: 'r1', autorId: 'u1' }),
        delete: vi.fn(),
      },
    };

    const service = new RecursosService(prismaMock as never);
    await expect(
      service.excluir('r1', {
        sub: 'u2',
        email: 'outro@rede.local',
        nome: 'Outro',
        perfil: PerfilUsuario.DOCENTE,
      }),
    ).rejects.toThrow(ForbiddenException);
    expect(prismaMock.recurso.delete).not.toHaveBeenCalled();
  });
});
