import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PerfilUsuario } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UsuariosService {
  constructor(private readonly prisma: PrismaService) {}

  async listar() {
    return this.prisma.usuario.findMany({
      select: {
        id: true,
        nome: true,
        email: true,
        perfil: true,
      },
      orderBy: [{ perfil: 'asc' }, { nome: 'asc' }],
    });
  }

  async atualizarPerfil(usuarioId: string, novoPerfil: PerfilUsuario) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id: usuarioId },
      select: { id: true, perfil: true },
    });

    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    if (
      usuario.perfil === PerfilUsuario.ADMIN &&
      novoPerfil !== PerfilUsuario.ADMIN
    ) {
      const totalAdmins = await this.prisma.usuario.count({
        where: { perfil: PerfilUsuario.ADMIN },
      });

      if (totalAdmins <= 1) {
        throw new BadRequestException(
          'Não é possível remover o perfil do último administrador ativo.',
        );
      }
    }

    return this.prisma.usuario.update({
      where: { id: usuarioId },
      data: { perfil: novoPerfil },
      select: {
        id: true,
        nome: true,
        email: true,
        perfil: true,
      },
    });
  }
}
