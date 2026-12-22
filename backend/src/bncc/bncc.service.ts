import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class BnccService {
  constructor(private readonly prisma: PrismaService) {}

  async buscarHabilidades(termo?: string, componente?: string) {
    const query = termo?.trim();

    return this.prisma.habilidadeBncc.findMany({
      where: {
        ...(query
          ? {
              OR: [
                { codigo: { startsWith: query.toUpperCase(), mode: 'insensitive' } },
                { descricao: { contains: query, mode: 'insensitive' } },
              ],
            }
          : {}),
        ...(componente
          ? {
              componente: {
                nome: { equals: componente.trim(), mode: 'insensitive' },
              },
            }
          : {}),
      },
      include: {
        componente: { select: { id: true, nome: true } },
        anos: {
          include: {
            ano: { select: { id: true, etapa: true, rotulo: true } },
          },
        },
      },
      orderBy: { codigo: 'asc' },
      take: 20,
    });
  }

  async listarComponentes() {
    return this.prisma.componenteCurricular.findMany({
      orderBy: { nome: 'asc' },
    });
  }

  async listarAnos() {
    return this.prisma.anoEscolar.findMany({
      orderBy: [{ etapa: 'asc' }, { rotulo: 'asc' }],
    });
  }
}
