import { BadRequestException, NotFoundException } from '@nestjs/common';
import { DocumentoBncc, EtapaBncc } from '@prisma/client';
import { describe, expect, it, vi } from 'vitest';
import { BnccService } from './bncc.service.js';

describe('BnccService', () => {
  it('busca habilidades por prefixo de código e componente com limite padrão 20', async () => {
    const retorno = [{ id: 'h1', codigo: 'EF06CI05' }];
    const prismaMock = {
      habilidadeBncc: {
        findMany: vi.fn().mockResolvedValue(retorno),
      },
    };

    const service = new BnccService(prismaMock as never);
    const resultado = await service.buscarHabilidades({
      termo: 'ef06ci',
      componente: 'Ciências',
    });

    expect(resultado).toEqual(retorno);
    expect(prismaMock.habilidadeBncc.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        take: 20,
        orderBy: { codigo: 'asc' },
        where: expect.objectContaining({
          OR: [
            { codigo: { startsWith: 'EF06CI', mode: 'insensitive' } },
            { descricao: { contains: 'ef06ci', mode: 'insensitive' } },
          ],
          componente: {
            is: {
              OR: [
                { nome: { equals: 'Ciências', mode: 'insensitive' } },
                { slug: { equals: 'Ciências', mode: 'insensitive' } },
              ],
            },
          },
        }),
      }),
    );
  });

  it('filtra por etapa, documento, área, campo de experiência e limita take em 100', async () => {
    const prismaMock = {
      habilidadeBncc: {
        findMany: vi.fn().mockResolvedValue([]),
      },
    };

    const service = new BnccService(prismaMock as never);
    await service.buscarHabilidades({
      etapa: 'educacao_infantil',
      documento: 'bncc-2018',
      campoExperiencia: 'cg',
      limite: '500',
    });

    expect(prismaMock.habilidadeBncc.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        take: 100,
        where: expect.objectContaining({
          etapa: EtapaBncc.EDUCACAO_INFANTIL,
          documento: DocumentoBncc.BNCC_2018,
          campoExperiencia: {
            is: {
              OR: [
                { nome: { equals: 'cg', mode: 'insensitive' } },
                { slug: { equals: 'cg', mode: 'insensitive' } },
                { sigla: { equals: 'CG', mode: 'insensitive' } },
              ],
            },
          },
        }),
      }),
    );
  });

  it('rejeita etapa ou documento inválidos com 400', async () => {
    const prismaMock = {
      habilidadeBncc: {
        findMany: vi.fn(),
      },
    };

    const service = new BnccService(prismaMock as never);

    await expect(
      service.buscarHabilidades({ etapa: 'INVALIDA' }),
    ).rejects.toThrow(BadRequestException);
    await expect(
      service.buscarHabilidades({ documento: 'INVALIDO' }),
    ).rejects.toThrow(BadRequestException);
    expect(prismaMock.habilidadeBncc.findMany).not.toHaveBeenCalled();
  });

  it('retorna habilidade pelo código normalizado ou 404 quando não existe', async () => {
    const habilidade = { id: 'h1', codigo: 'EF06CI05' };
    const prismaMock = {
      habilidadeBncc: {
        findUnique: vi
          .fn()
          .mockResolvedValueOnce(habilidade)
          .mockResolvedValueOnce(null),
      },
    };

    const service = new BnccService(prismaMock as never);

    await expect(service.buscarPorCodigo(' ef06ci05 ')).resolves.toEqual(
      habilidade,
    );
    await expect(service.buscarPorCodigo('EF99XX99')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('lista apenas componentes com habilidades próprias por padrão', async () => {
    const prismaMock = {
      componenteCurricular: {
        findMany: vi.fn().mockResolvedValue([]),
      },
    };

    const service = new BnccService(prismaMock as never);

    await service.listarComponentes();
    expect(prismaMock.componenteCurricular.findMany).toHaveBeenCalledWith({
      where: { temHabilidadesProprias: true },
      orderBy: { nome: 'asc' },
    });

    await service.listarComponentes(true);
    expect(prismaMock.componenteCurricular.findMany).toHaveBeenLastCalledWith({
      where: undefined,
      orderBy: { nome: 'asc' },
    });
  });

  it('lista áreas filtradas por etapa e anos ordenados por ordem', async () => {
    const prismaMock = {
      areaConhecimento: {
        findMany: vi.fn().mockResolvedValue([]),
      },
      anoEscolar: {
        findMany: vi.fn().mockResolvedValue([]),
      },
    };

    const service = new BnccService(prismaMock as never);

    await service.listarAreas('EM');
    expect(prismaMock.areaConhecimento.findMany).toHaveBeenCalledWith({
      where: { etapa: EtapaBncc.ENSINO_MEDIO },
      orderBy: [{ etapa: 'asc' }, { nome: 'asc' }],
    });

    await service.listarAnos('ENSINO_FUNDAMENTAL');
    expect(prismaMock.anoEscolar.findMany).toHaveBeenCalledWith({
      where: { etapa: 'Ensino Fundamental' },
      orderBy: [{ ordem: 'asc' }, { rotulo: 'asc' }],
    });
  });
});
