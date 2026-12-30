import type { Prisma } from '@prisma/client';

export const RECURSO_PUBLICO_INCLUDE = {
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
            orderBy: { ano: { ordem: 'asc' } },
          },
        },
      },
    },
  },
} satisfies Prisma.RecursoInclude;

export const RECURSO_COMPLETO_INCLUDE = {
  ...RECURSO_PUBLICO_INCLUDE,
  material: {
    select: {
      origem: true,
      urlExterna: true,
      chaveStorage: true,
      tipoMime: true,
      tamanhoBytes: true,
      statusVerificacao: true,
      verificadoEm: true,
    },
  },
  decisoesCuradoria: {
    include: { curador: { select: { id: true, nome: true } } },
    orderBy: { registradaEm: 'desc' },
  },
  ocorrenciasModeracao: {
    include: { moderador: { select: { id: true, nome: true } } },
    orderBy: { registradaEm: 'desc' },
  },
} satisfies Prisma.RecursoInclude;

export function serializarRecurso<
  T extends { material: { tamanhoBytes: bigint | null } | null },
>(recurso: T) {
  return {
    ...recurso,
    material: recurso.material
      ? {
          ...recurso.material,
          tamanhoBytes:
            recurso.material.tamanhoBytes !== null
              ? Number(recurso.material.tamanhoBytes)
              : null,
        }
      : null,
  };
}
