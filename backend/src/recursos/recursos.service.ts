import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  OrigemMaterial,
  PerfilUsuario,
  StatusCuradoria,
  StatusVerificacao,
  TipoMidia,
} from '@prisma/client';
import type { UsuarioAutenticado } from '../auth/decorators/usuario-atual.decorator.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { AtualizarRecursoDto } from './dto/atualizar-recurso.dto.js';
import { CriarRecursoDto } from './dto/criar-recurso.dto.js';
import {
  RECURSO_COMPLETO_INCLUDE,
  RECURSO_PUBLICO_INCLUDE,
  serializarRecurso,
} from './recursos.include.js';

export interface FiltroRecursosParams {
  habilidade?: string;
  disciplina?: string;
  ano?: string;
  midia?: TipoMidia;
}

const PERFIS_REVISAO: PerfilUsuario[] = [
  PerfilUsuario.CURADOR,
  PerfilUsuario.MODERADOR,
  PerfilUsuario.ADMIN,
];

@Injectable()
export class RecursosService {
  constructor(private readonly prisma: PrismaService) {}

  private validarMaterial(
    origem: OrigemMaterial,
    urlExterna?: string | null,
    chaveStorage?: string | null,
  ) {
    const urlLimpa = urlExterna?.trim() || null;
    const chaveLimpa = chaveStorage?.trim() || null;

    if (origem === OrigemMaterial.LINK) {
      if (!urlLimpa || chaveLimpa) {
        throw new BadRequestException(
          'Para origem LINK, informe urlExterna válida e deixe chaveStorage vazia.',
        );
      }
      return {
        urlExterna: urlLimpa,
        chaveStorage: null,
        statusVerificacao: StatusVerificacao.NAO_APLICAVEL,
      };
    }

    if (!chaveLimpa || urlLimpa) {
      throw new BadRequestException(
        'Para origem ARQUIVO, informe chaveStorage e deixe urlExterna vazia.',
      );
    }

    return {
      urlExterna: null,
      chaveStorage: chaveLimpa,
      statusVerificacao: StatusVerificacao.PENDENTE,
    };
  }

  private async resolverHabilidades(codigos: string[]) {
    const normalizados = [
      ...new Set(codigos.map((c) => c.trim().toUpperCase()).filter(Boolean)),
    ];

    if (normalizados.length === 0) {
      throw new BadRequestException(
        'Informe pelo menos uma habilidade válida da BNCC.',
      );
    }

    const encontradas = await this.prisma.habilidadeBncc.findMany({
      where: { codigo: { in: normalizados } },
      select: { id: true, codigo: true },
    });

    if (encontradas.length !== normalizados.length) {
      const encontradosSet = new Set(encontradas.map((h) => h.codigo));
      const inexistentes = normalizados.filter((c) => !encontradosSet.has(c));
      throw new BadRequestException(
        `Habilidade(s) BNCC não encontrada(s): ${inexistentes.join(', ')}.`,
      );
    }

    return encontradas;
  }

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
      include: RECURSO_PUBLICO_INCLUDE,
      orderBy: { criadoEm: 'desc' },
    });

    return recursos.map(serializarRecurso);
  }

  async listarMeus(autorId: string) {
    const recursos = await this.prisma.recurso.findMany({
      where: { autorId },
      include: RECURSO_COMPLETO_INCLUDE,
      orderBy: { criadoEm: 'desc' },
    });

    return recursos.map(serializarRecurso);
  }

  async buscarPorId(id: string, usuario?: UsuarioAutenticado) {
    const recurso = await this.prisma.recurso.findUnique({
      where: { id },
      include: RECURSO_COMPLETO_INCLUDE,
    });

    if (!recurso) {
      throw new NotFoundException('Recurso não encontrado.');
    }

    const materialElegivel =
      recurso.material?.origem === OrigemMaterial.LINK ||
      (recurso.material?.origem === OrigemMaterial.ARQUIVO &&
        recurso.material.statusVerificacao === StatusVerificacao.LIBERADO);

    const publicado =
      recurso.statusCuradoria === StatusCuradoria.APROVADO &&
      !recurso.bloqueadoModeracao &&
      materialElegivel;

    const podeVerInterno = Boolean(
      usuario &&
        (usuario.sub === recurso.autorId ||
          PERFIS_REVISAO.includes(usuario.perfil)),
    );

    if (!publicado && !podeVerInterno) {
      throw new NotFoundException('Recurso não encontrado.');
    }

    if (!podeVerInterno) {
      const publico = await this.prisma.recurso.findUniqueOrThrow({
        where: { id },
        include: RECURSO_PUBLICO_INCLUDE,
      });
      return serializarRecurso(publico);
    }

    return serializarRecurso(recurso);
  }

  async criar(autorId: string, dto: CriarRecursoDto) {
    const material = this.validarMaterial(
      dto.origem,
      dto.urlExterna,
      dto.chaveStorage,
    );

    const licenca = await this.prisma.licenca.findUnique({
      where: { id: dto.licencaId },
      select: { id: true },
    });

    if (!licenca) {
      throw new BadRequestException('Licença informada não foi encontrada.');
    }

    const habilidades = await this.resolverHabilidades(dto.habilidadeCodigos);

    try {
      const criado = await this.prisma.$transaction(async (tx) =>
        tx.recurso.create({
          data: {
            autorId,
            licencaId: licenca.id,
            titulo: dto.titulo.trim(),
            descricao: dto.descricao.trim(),
            tipoMidia: dto.tipoMidia,
            statusCuradoria: StatusCuradoria.PENDENTE,
            bloqueadoModeracao: false,
            material: {
              create: {
                origem: dto.origem,
                urlExterna: material.urlExterna,
                chaveStorage: material.chaveStorage,
                tipoMime: dto.tipoMime?.trim() || null,
                tamanhoBytes:
                  dto.tamanhoBytes !== undefined
                    ? BigInt(dto.tamanhoBytes)
                    : null,
                statusVerificacao: material.statusVerificacao,
              },
            },
            habilidades: {
              create: habilidades.map((h) => ({ habilidadeId: h.id })),
            },
          },
          include: RECURSO_COMPLETO_INCLUDE,
        }),
      );

      return serializarRecurso(criado);
    } catch (erro) {
      if (
        typeof erro === 'object' &&
        erro !== null &&
        'code' in erro &&
        erro.code === 'P2002'
      ) {
        throw new ConflictException(
          'Já existe um material cadastrado com esta chave de armazenamento.',
        );
      }
      throw erro;
    }
  }

  async atualizar(
    id: string,
    usuario: UsuarioAutenticado,
    dto: AtualizarRecursoDto,
  ) {
    const existente = await this.prisma.recurso.findUnique({
      where: { id },
      include: { material: true },
    });

    if (!existente) {
      throw new NotFoundException('Recurso não encontrado.');
    }

    const isAdmin = usuario.perfil === PerfilUsuario.ADMIN;
    if (existente.autorId !== usuario.sub && !isAdmin) {
      throw new ForbiddenException(
        'Apenas o autor ou um administrador pode editar este recurso.',
      );
    }

    if (
      !isAdmin &&
      existente.statusCuradoria === StatusCuradoria.APROVADO
    ) {
      throw new BadRequestException(
        'Recursos já aprovados não podem ser alterados diretamente pelo autor.',
      );
    }

    if (dto.licencaId) {
      const licenca = await this.prisma.licenca.findUnique({
        where: { id: dto.licencaId },
        select: { id: true },
      });
      if (!licenca) {
        throw new BadRequestException('Licença informada não foi encontrada.');
      }
    }

    const habilidades = dto.habilidadeCodigos
      ? await this.resolverHabilidades(dto.habilidadeCodigos)
      : undefined;

    const origemAlvo = dto.origem ?? existente.material?.origem;
    const deveAtualizarMaterial =
      dto.origem !== undefined ||
      dto.urlExterna !== undefined ||
      dto.chaveStorage !== undefined ||
      dto.tipoMime !== undefined ||
      dto.tamanhoBytes !== undefined;

    const materialValidado =
      deveAtualizarMaterial && origemAlvo
        ? this.validarMaterial(
            origemAlvo,
            dto.urlExterna !== undefined
              ? dto.urlExterna
              : existente.material?.urlExterna,
            dto.chaveStorage !== undefined
              ? dto.chaveStorage
              : existente.material?.chaveStorage,
          )
        : undefined;

    const atualizado = await this.prisma.$transaction(async (tx) => {
      if (habilidades) {
        await tx.recursoHabilidade.deleteMany({ where: { recursoId: id } });
      }

      return tx.recurso.update({
        where: { id },
        data: {
          ...(dto.titulo !== undefined ? { titulo: dto.titulo.trim() } : {}),
          ...(dto.descricao !== undefined
            ? { descricao: dto.descricao.trim() }
            : {}),
          ...(dto.tipoMidia !== undefined ? { tipoMidia: dto.tipoMidia } : {}),
          ...(dto.licencaId !== undefined ? { licencaId: dto.licencaId } : {}),
          ...(existente.statusCuradoria === StatusCuradoria.AJUSTES_SOLICITADOS
            ? { statusCuradoria: StatusCuradoria.PENDENTE }
            : {}),
          ...(materialValidado && origemAlvo
            ? {
                material: {
                  upsert: {
                    create: {
                      origem: origemAlvo,
                      urlExterna: materialValidado.urlExterna,
                      chaveStorage: materialValidado.chaveStorage,
                      tipoMime: dto.tipoMime?.trim() || null,
                      tamanhoBytes:
                        dto.tamanhoBytes !== undefined
                          ? BigInt(dto.tamanhoBytes)
                          : null,
                      statusVerificacao: materialValidado.statusVerificacao,
                    },
                    update: {
                      origem: origemAlvo,
                      urlExterna: materialValidado.urlExterna,
                      chaveStorage: materialValidado.chaveStorage,
                      ...(dto.tipoMime !== undefined
                        ? { tipoMime: dto.tipoMime?.trim() || null }
                        : {}),
                      ...(dto.tamanhoBytes !== undefined
                        ? { tamanhoBytes: BigInt(dto.tamanhoBytes) }
                        : {}),
                      statusVerificacao: materialValidado.statusVerificacao,
                      verificadoEm: null,
                    },
                  },
                },
              }
            : {}),
          ...(habilidades
            ? {
                habilidades: {
                  create: habilidades.map((h) => ({ habilidadeId: h.id })),
                },
              }
            : {}),
        },
        include: RECURSO_COMPLETO_INCLUDE,
      });
    });

    return serializarRecurso(atualizado);
  }

  async excluir(id: string, usuario: UsuarioAutenticado) {
    const existente = await this.prisma.recurso.findUnique({
      where: { id },
      select: { id: true, autorId: true },
    });

    if (!existente) {
      throw new NotFoundException('Recurso não encontrado.');
    }

    if (
      existente.autorId !== usuario.sub &&
      usuario.perfil !== PerfilUsuario.ADMIN
    ) {
      throw new ForbiddenException(
        'Apenas o autor ou um administrador pode excluir este recurso.',
      );
    }

    await this.prisma.recurso.delete({ where: { id } });
    return { mensagem: 'Recurso excluído com sucesso.', id };
  }
}
