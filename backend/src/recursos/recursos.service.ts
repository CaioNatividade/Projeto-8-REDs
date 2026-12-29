import { Injectable } from '@nestjs/common';
import {
  OrigemMaterial,
  StatusCuradoria,
  StatusVerificacao,
  TipoMidia,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';

export interface FiltroRecursosParams {
  habilidade?: string;
  disciplina?: string;
  ano?: string;
  midia?: TipoMidia;
}

@Injectable()
export class RecursosService {
  constructor(private readonly prisma: PrismaService) {}

  async listarPublicados(filtros: FiltroRecursosParams) {
    const temFiltroCurricular = Boolean(
      filtros.habilidade || filtros.disciplina || filtros.ano,
    );

    const recursos = await this.prisma.recurso.findMany({
      where: {
        statusCuradoria: StatusCuradoria.APROVADO,
        bloqueadoModeracao: false,
        material: {
          OR: [
            { origem: OrigemMaterial.LINK },
            {
              origem: OrigemMaterial.ARQUIVO,
              statusVerificacao: StatusVerificacao.LIBERADO,
            },
          ],
        },
        ...(filtros.midia ? { tipoMidia: filtros.midia } : {}),
        ...(temFiltroCurricular
          ? {
              habilidades: {
                some: {
                  habilidade: {
                    ...(filtros.habilidade
                      ? {
                          codigo: {
                            equals: filtros.habilidade.trim().toUpperCase(),
                          },
                        }
                      : {}),
                    ...(filtros.disciplina
                      ? {
                          componente: {
                            is: {
                              nome: {
                                equals: filtros.disciplina.trim(),
                                mode: 'insensitive',
                              },
                            },
                          },
                        }
                      : {}),
                    ...(filtros.ano
                      ? {
                          anos: {
                            some: {
                              ano: {
                                rotulo: {
                                  equals: filtros.ano.trim(),
                                  mode: 'insensitive',
                                },
                              },
                            },
                          },
                        }
                      : {}),
                  },
                },
              },
            }
          : {}),
      },
      include: {
        autor: { select: { id: true, nome: true } },
        licenca: { select: { id: true, codigo: true, nome: true, url: true } },
        material: {
          select: {
            origem: true,
            urlExterna: true,
            tipoMime: true,
            tamanhoBytes: true,
            statusVerificacao: true,
          },
        },
        habilidades: {
          include: {
            habilidade: {
              include: {
                componente: { select: { id: true, nome: true } },
                areaConhecimento: { select: { id: true, nome: true } },
                campoExperiencia: {
                  select: { id: true, sigla: true, nome: true },
                },
                anos: {
                  include: { ano: { select: { rotulo: true, etapa: true } } },
                },
              },
            },
          },
        },
      },
      orderBy: { criadoEm: 'desc' },
    });

    return recursos.map((recurso) => ({
      ...recurso,
      material: recurso.material
        ? {
            ...recurso.material,
            tamanhoBytes: recurso.material.tamanhoBytes
              ? Number(recurso.material.tamanhoBytes)
              : null,
          }
        : null,
    }));
  }
}
