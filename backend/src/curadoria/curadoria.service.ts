import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  OrigemMaterial,
  StatusCuradoria,
  StatusVerificacao,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  RECURSO_COMPLETO_INCLUDE,
  serializarRecurso,
} from '../recursos/recursos.include.js';
import { RegistrarDecisaoDto } from './dto/registrar-decisao.dto.js';

@Injectable()
export class CuradoriaService {
  constructor(private readonly prisma: PrismaService) {}

  async listarPendencias() {
    const recursos = await this.prisma.recurso.findMany({
      where: { statusCuradoria: StatusCuradoria.PENDENTE },
      include: RECURSO_COMPLETO_INCLUDE,
      orderBy: { criadoEm: 'asc' },
    });

    return recursos.map(serializarRecurso);
  }

  async registrarDecisao(
    recursoId: string,
    curadorId: string,
    dto: RegistrarDecisaoDto,
  ) {
    const recurso = await this.prisma.recurso.findUnique({
      where: { id: recursoId },
      include: { material: true },
    });

    if (!recurso) {
      throw new NotFoundException('Recurso não encontrado.');
    }

    const justificativaLimpa = dto.justificativa?.trim() || null;

    if (
      (dto.resultado === StatusCuradoria.AJUSTES_SOLICITADOS ||
        dto.resultado === StatusCuradoria.REJEITADO) &&
      !justificativaLimpa
    ) {
      throw new BadRequestException(
        'Justificativa é obrigatória ao solicitar ajustes ou rejeitar um recurso.',
      );
    }

    if (
      dto.resultado === StatusCuradoria.APROVADO &&
      recurso.material?.origem === OrigemMaterial.ARQUIVO &&
      recurso.material.statusVerificacao !== StatusVerificacao.LIBERADO
    ) {
      throw new BadRequestException(
        'Arquivos só podem ser aprovados após verificação liberada pela moderação.',
      );
    }

    const atualizado = await this.prisma.$transaction(async (tx) => {
      await tx.decisaoCuradoria.create({
        data: {
          recursoId,
          curadorId,
          resultado: dto.resultado,
          justificativa: justificativaLimpa,
        },
      });

      return tx.recurso.update({
        where: { id: recursoId },
        data: { statusCuradoria: dto.resultado },
        include: RECURSO_COMPLETO_INCLUDE,
      });
    });

    return serializarRecurso(atualizado);
  }
}
