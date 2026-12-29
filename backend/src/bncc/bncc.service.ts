import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DocumentoBncc, EtapaBncc, type Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';

export interface BuscarHabilidadesParams {
  termo?: string;
  componente?: string;
  etapa?: string;
  documento?: string;
  area?: string;
  campoExperiencia?: string;
  ano?: string;
  limite?: string;
}

const ETAPA_NORMALIZADA: Record<string, EtapaBncc> = {
  EDUCACAO_INFANTIL: EtapaBncc.EDUCACAO_INFANTIL,
  'EDUCACAO INFANTIL': EtapaBncc.EDUCACAO_INFANTIL,
  'EDUCAÇÃO INFANTIL': EtapaBncc.EDUCACAO_INFANTIL,
  EI: EtapaBncc.EDUCACAO_INFANTIL,
  ENSINO_FUNDAMENTAL: EtapaBncc.ENSINO_FUNDAMENTAL,
  'ENSINO FUNDAMENTAL': EtapaBncc.ENSINO_FUNDAMENTAL,
  EF: EtapaBncc.ENSINO_FUNDAMENTAL,
  ENSINO_MEDIO: EtapaBncc.ENSINO_MEDIO,
  'ENSINO MEDIO': EtapaBncc.ENSINO_MEDIO,
  'ENSINO MÉDIO': EtapaBncc.ENSINO_MEDIO,
  EM: EtapaBncc.ENSINO_MEDIO,
};

const ETAPA_ROTULO: Record<EtapaBncc, string> = {
  [EtapaBncc.EDUCACAO_INFANTIL]: 'Educação Infantil',
  [EtapaBncc.ENSINO_FUNDAMENTAL]: 'Ensino Fundamental',
  [EtapaBncc.ENSINO_MEDIO]: 'Ensino Médio',
};

const DOCUMENTO_NORMALIZADO: Record<string, DocumentoBncc> = {
  BNCC_2018: DocumentoBncc.BNCC_2018,
  'BNCC-2018': DocumentoBncc.BNCC_2018,
  COMPUTACAO_2022: DocumentoBncc.COMPUTACAO_2022,
  'COMPUTACAO-2022': DocumentoBncc.COMPUTACAO_2022,
};

const HABILIDADE_INCLUDE = {
  componente: { select: { id: true, slug: true, nome: true } },
  areaConhecimento: {
    select: { id: true, slug: true, etapa: true, nome: true },
  },
  campoExperiencia: {
    select: { id: true, slug: true, sigla: true, nome: true },
  },
  anos: {
    include: {
      ano: {
        select: {
          id: true,
          codigoExterno: true,
          etapa: true,
          rotulo: true,
          ordem: true,
        },
      },
    },
    orderBy: { ano: { ordem: 'asc' } },
  },
} satisfies Prisma.HabilidadeBnccInclude;

@Injectable()
export class BnccService {
  constructor(private readonly prisma: PrismaService) {}

  private parseEtapa(valor?: string): EtapaBncc | undefined {
    const limpo = valor?.trim();
    if (!limpo) {
      return undefined;
    }

    const etapa = ETAPA_NORMALIZADA[limpo.toUpperCase()];
    if (!etapa) {
      throw new BadRequestException(
        `Etapa inválida: "${limpo}". Use EDUCACAO_INFANTIL, ENSINO_FUNDAMENTAL ou ENSINO_MEDIO.`,
      );
    }

    return etapa;
  }

  private parseDocumento(valor?: string): DocumentoBncc | undefined {
    const limpo = valor?.trim();
    if (!limpo) {
      return undefined;
    }

    const documento = DOCUMENTO_NORMALIZADO[limpo.toUpperCase()];
    if (!documento) {
      throw new BadRequestException(
        `Documento inválido: "${limpo}". Use BNCC_2018 ou COMPUTACAO_2022.`,
      );
    }

    return documento;
  }

  private parseLimite(valor?: string): number {
    if (!valor?.trim()) {
      return 20;
    }

    const parsed = Number.parseInt(valor, 10);
    if (Number.isNaN(parsed) || parsed < 1) {
      throw new BadRequestException(
        'Parâmetro "limite" deve ser um número inteiro entre 1 e 100.',
      );
    }

    return Math.min(parsed, 100);
  }

  async buscarHabilidades(params: BuscarHabilidadesParams = {}) {
    const query = params.termo?.trim();
    const componente = params.componente?.trim();
    const area = params.area?.trim();
    const campoExperiencia = params.campoExperiencia?.trim();
    const ano = params.ano?.trim();
    const etapa = this.parseEtapa(params.etapa);
    const documento = this.parseDocumento(params.documento);
    const take = this.parseLimite(params.limite);

    return this.prisma.habilidadeBncc.findMany({
      where: {
        ...(etapa ? { etapa } : {}),
        ...(documento ? { documento } : {}),
        ...(query
          ? {
              OR: [
                {
                  codigo: {
                    startsWith: query.toUpperCase(),
                    mode: 'insensitive',
                  },
                },
                { descricao: { contains: query, mode: 'insensitive' } },
              ],
            }
          : {}),
        ...(componente
          ? {
              componente: {
                is: {
                  OR: [
                    { nome: { equals: componente, mode: 'insensitive' } },
                    { slug: { equals: componente, mode: 'insensitive' } },
                  ],
                },
              },
            }
          : {}),
        ...(area
          ? {
              areaConhecimento: {
                is: {
                  OR: [
                    { nome: { equals: area, mode: 'insensitive' } },
                    { slug: { equals: area, mode: 'insensitive' } },
                  ],
                },
              },
            }
          : {}),
        ...(campoExperiencia
          ? {
              campoExperiencia: {
                is: {
                  OR: [
                    { nome: { equals: campoExperiencia, mode: 'insensitive' } },
                    { slug: { equals: campoExperiencia, mode: 'insensitive' } },
                    {
                      sigla: {
                        equals: campoExperiencia.toUpperCase(),
                        mode: 'insensitive',
                      },
                    },
                  ],
                },
              },
            }
          : {}),
        ...(ano
          ? {
              anos: {
                some: {
                  ano: {
                    OR: [
                      { rotulo: { equals: ano, mode: 'insensitive' } },
                      { codigoExterno: { equals: ano, mode: 'insensitive' } },
                    ],
                  },
                },
              },
            }
          : {}),
      },
      include: HABILIDADE_INCLUDE,
      orderBy: { codigo: 'asc' },
      take,
    });
  }

  async buscarPorCodigo(codigo: string) {
    const codigoNormalizado = codigo.trim().toUpperCase();
    const habilidade = await this.prisma.habilidadeBncc.findUnique({
      where: { codigo: codigoNormalizado },
      include: HABILIDADE_INCLUDE,
    });

    if (!habilidade) {
      throw new NotFoundException(
        `Habilidade BNCC "${codigoNormalizado}" não encontrada.`,
      );
    }

    return habilidade;
  }

  async listarComponentes(incluirTodos = false) {
    return this.prisma.componenteCurricular.findMany({
      where: incluirTodos ? undefined : { temHabilidadesProprias: true },
      orderBy: { nome: 'asc' },
    });
  }

  async listarAreas(etapa?: string) {
    const etapaEnum = this.parseEtapa(etapa);

    return this.prisma.areaConhecimento.findMany({
      where: etapaEnum ? { etapa: etapaEnum } : undefined,
      orderBy: [{ etapa: 'asc' }, { nome: 'asc' }],
    });
  }

  async listarCamposExperiencia() {
    return this.prisma.campoExperiencia.findMany({
      orderBy: { nome: 'asc' },
    });
  }

  async listarAnos(etapa?: string) {
    const etapaEnum = this.parseEtapa(etapa);

    return this.prisma.anoEscolar.findMany({
      where: etapaEnum ? { etapa: ETAPA_ROTULO[etapaEnum] } : undefined,
      orderBy: [{ ordem: 'asc' }, { rotulo: 'asc' }],
    });
  }
}
