import { BadRequestException } from '@nestjs/common';
import {
  OrigemMaterial,
  StatusVerificacao,
  TipoOcorrenciaModeracao,
} from '@prisma/client';
import { describe, expect, it, vi } from 'vitest';
import { ModeracaoService } from './moderacao.service.js';

describe('ModeracaoService', () => {
  it('rejeita verificação técnica de recurso com origem LINK', async () => {
    const prismaMock = {
      recurso: {
        findUnique: vi.fn().mockResolvedValue({
          id: 'r1',
          material: { origem: OrigemMaterial.LINK },
        }),
      },
      $transaction: vi.fn(),
    };

    const service = new ModeracaoService(prismaMock as never);
    await expect(
      service.verificarArquivo('r1', 'mod1', {
        status: StatusVerificacao.LIBERADO,
      }),
    ).rejects.toThrow(BadRequestException);
    expect(prismaMock.$transaction).not.toHaveBeenCalled();
  });

  it('libera anexo e registra ocorrência ANEXO na mesma transação', async () => {
    const updateMaterial = vi.fn().mockResolvedValue({});
    const createOcorrencia = vi.fn().mockResolvedValue({});
    const findRecurso = vi.fn().mockResolvedValue({
      id: 'r1',
      material: {
        origem: OrigemMaterial.ARQUIVO,
        statusVerificacao: StatusVerificacao.LIBERADO,
        tamanhoBytes: BigInt(512),
      },
    });
    const prismaMock = {
      recurso: {
        findUnique: vi.fn().mockResolvedValue({
          id: 'r1',
          material: { origem: OrigemMaterial.ARQUIVO },
        }),
      },
      $transaction: vi.fn(async (cb: (tx: unknown) => unknown) =>
        cb({
          materialRecurso: { update: updateMaterial },
          ocorrenciaModeracao: { create: createOcorrencia },
          recurso: { findUniqueOrThrow: findRecurso },
        }),
      ),
    };

    const service = new ModeracaoService(prismaMock as never);
    const res = await service.verificarArquivo('r1', 'mod1', {
      status: StatusVerificacao.LIBERADO,
    });

    expect(res.material?.tamanhoBytes).toBe(512);
    expect(updateMaterial).toHaveBeenCalledTimes(1);
    expect(createOcorrencia).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          tipo: TipoOcorrenciaModeracao.ANEXO,
          acao: 'LIBERAR_ANEXO',
        }),
      }),
    );
  });

  it('registra ocorrência e bloqueia recurso na mesma transação', async () => {
    const createOcorrencia = vi.fn().mockResolvedValue({});
    const updateRecurso = vi.fn().mockResolvedValue({
      id: 'r1',
      bloqueadoModeracao: true,
      material: { tamanhoBytes: null },
    });
    const prismaMock = {
      recurso: { findUnique: vi.fn().mockResolvedValue({ id: 'r1' }) },
      $transaction: vi.fn(async (cb: (tx: unknown) => unknown) =>
        cb({
          ocorrenciaModeracao: { create: createOcorrencia },
          recurso: { update: updateRecurso },
        }),
      ),
    };

    const service = new ModeracaoService(prismaMock as never);
    const res = await service.registrarOcorrencia('r1', 'mod1', {
      tipo: TipoOcorrenciaModeracao.LINK_QUEBRADO,
      acao: 'BLOQUEAR_RECURSO',
      detalhes: 'Retorna erro 404.',
      bloqueadoModeracao: true,
    });

    expect(res.bloqueadoModeracao).toBe(true);
    expect(updateRecurso).toHaveBeenCalledWith(
      expect.objectContaining({
        data: { bloqueadoModeracao: true },
      }),
    );
  });
});
