import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  OrigemMaterial,
  StatusVerificacao,
  TipoOcorrenciaModeracao,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  RECURSO_COMPLETO_INCLUDE,
  serializarRecurso,
} from '../recursos/recursos.include.js';
import { RegistrarOcorrenciaDto } from './dto/registrar-ocorrencia.dto.js';
import { VerificarArquivoDto } from './dto/verificar-arquivo.dto.js';

export interface FiltroModeracaoParams {
  pendentesVerificacao?: boolean;
  bloqueados?: boolean;
}

@Injectable()
export class ModeracaoService {
  constructor(private readonly prisma: PrismaService) {}

  async listarRecursos(filtros: FiltroModeracaoParams = {}) {
    const recursos = await this.prisma.recurso.findMany({
      where: {
        ...(filtros.bloqueados ? { bloqueadoModeracao: true } : {}),
        ...(filtros.pendentesVerificacao
          ? {
              material: {
                origem: OrigemMaterial.ARQUIVO,
                statusVerificacao: StatusVerificacao.PENDENTE,
              },
            }
          : {}),
      },
      include: RECURSO_COMPLETO_INCLUDE,
      orderBy: { criadoEm: 'desc' },
    });

    return recursos.map(serializarRecurso);
  }

  async registrarOcorrencia(
    recursoId: string,
    moderadorId: string,
    dto: RegistrarOcorrenciaDto,
  ) {
    const recurso = await this.prisma.recurso.findUnique({
      where: { id: recursoId },
      select: { id: true },
    });

    if (!recurso) {
      throw new NotFoundException('Recurso não encontrado.');
    }

    const atualizado = await this.prisma.$transaction(async (tx) => {
      await tx.ocorrenciaModeracao.create({
        data: {
          recursoId,
          moderadorId,
          tipo: dto.tipo,
          acao: dto.acao.trim(),
          detalhes: dto.detalhes.trim(),
        },
      });

      return tx.recurso.update({
        where: { id: recursoId },
        data:
          dto.bloqueadoModeracao !== undefined
            ? { bloqueadoModeracao: dto.bloqueadoModeracao }
            : {},
        include: RECURSO_COMPLETO_INCLUDE,
      });
    });

    return serializarRecurso(atualizado);
  }

  async verificarArquivo(
    recursoId: string,
    moderadorId: string,
    dto: VerificarArquivoDto,
  ) {
    const recurso = await this.prisma.recurso.findUnique({
      where: { id: recursoId },
      include: { material: true },
    });

    if (!recurso) {
      throw new NotFoundException('Recurso não encontrado.');
    }

    if (recurso.material?.origem !== OrigemMaterial.ARQUIVO) {
      throw new BadRequestException(
        'Apenas recursos com origem ARQUIVO passam por verificação de anexo.',
      );
    }

    const detalhes =
      dto.detalhes?.trim() ||
      (dto.status === StatusVerificacao.LIBERADO
        ? 'Anexo verificado e liberado.'
        : 'Anexo reprovado na verificação técnica.');

    const atualizado = await this.prisma.$transaction(async (tx) => {
      await tx.materialRecurso.update({
        where: { recursoId },
        data: {
          statusVerificacao: dto.status,
          verificadoEm: new Date(),
        },
      });

      await tx.ocorrenciaModeracao.create({
        data: {
          recursoId,
          moderadorId,
          tipo: TipoOcorrenciaModeracao.ANEXO,
          acao:
            dto.status === StatusVerificacao.LIBERADO
              ? 'LIBERAR_ANEXO'
              : 'REPROVAR_ANEXO',
          detalhes,
        },
      });

      return tx.recurso.findUniqueOrThrow({
        where: { id: recursoId },
        include: RECURSO_COMPLETO_INCLUDE,
      });
    });

    return serializarRecurso(atualizado);
  }
}
