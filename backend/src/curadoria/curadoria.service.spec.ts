import { BadRequestException, NotFoundException } from '@nestjs/common';
import {
  OrigemMaterial,
  StatusCuradoria,
  StatusVerificacao,
} from '@prisma/client';
import { describe, expect, it, vi } from 'vitest';
import { CuradoriaService } from './curadoria.service.js';

describe('CuradoriaService', () => {
  it('recusa aprovação de arquivo ainda pendente de verificação', async () => {
    const prismaMock = {
      recurso: {
        findUnique: vi.fn().mockResolvedValue({
          id: 'r1',
          material: {
            origem: OrigemMaterial.ARQUIVO,
            statusVerificacao: StatusVerificacao.PENDENTE,
          },
        }),
      },
      $transaction: vi.fn(),
    };

    const service = new CuradoriaService(prismaMock as never);
    await expect(
      service.registrarDecisao('r1', 'cur1', {
        resultado: StatusCuradoria.APROVADO,
      }),
    ).rejects.toThrow(BadRequestException);
    expect(prismaMock.$transaction).not.toHaveBeenCalled();
  });

  it('exige justificativa ao solicitar ajustes ou rejeitar', async () => {
    const prismaMock = {
      recurso: {
        findUnique: vi.fn().mockResolvedValue({
          id: 'r1',
          material: {
            origem: OrigemMaterial.LINK,
            statusVerificacao: StatusVerificacao.NAO_APLICAVEL,
          },
        }),
      },
      $transaction: vi.fn(),
    };

    const service = new CuradoriaService(prismaMock as never);
    await expect(
      service.registrarDecisao('r1', 'cur1', {
        resultado: StatusCuradoria.AJUSTES_SOLICITADOS,
      }),
    ).rejects.toThrow(BadRequestException);
    await expect(
      service.registrarDecisao('r1', 'cur1', {
        resultado: StatusCuradoria.REJEITADO,
        justificativa: '   ',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('aprova recurso elegível e grava decisão na mesma transação', async () => {
    const createDecisao = vi.fn().mockResolvedValue({});
    const updateRecurso = vi.fn().mockResolvedValue({
      id: 'r1',
      statusCuradoria: StatusCuradoria.APROVADO,
      material: { tamanhoBytes: null },
    });
    const prismaMock = {
      recurso: {
        findUnique: vi.fn().mockResolvedValue({
          id: 'r1',
          material: {
            origem: OrigemMaterial.ARQUIVO,
            statusVerificacao: StatusVerificacao.LIBERADO,
          },
        }),
      },
      $transaction: vi.fn(async (cb: (tx: unknown) => unknown) =>
        cb({
          decisaoCuradoria: { create: createDecisao },
          recurso: { update: updateRecurso },
        }),
      ),
    };

    const service = new CuradoriaService(prismaMock as never);
    const res = await service.registrarDecisao('r1', 'cur1', {
      resultado: StatusCuradoria.APROVADO,
      justificativa: 'Excelente alinhamento BNCC.',
    });

    expect(res.statusCuradoria).toBe(StatusCuradoria.APROVADO);
    expect(createDecisao).toHaveBeenCalledTimes(1);
    expect(updateRecurso).toHaveBeenCalledWith(
      expect.objectContaining({
        data: { statusCuradoria: StatusCuradoria.APROVADO },
      }),
    );
  });

  it('retorna 404 quando recurso não existe', async () => {
    const prismaMock = {
      recurso: { findUnique: vi.fn().mockResolvedValue(null) },
    };
    const service = new CuradoriaService(prismaMock as never);
    await expect(
      service.registrarDecisao('r404', 'cur1', {
        resultado: StatusCuradoria.APROVADO,
      }),
    ).rejects.toThrow(NotFoundException);
  });
});
