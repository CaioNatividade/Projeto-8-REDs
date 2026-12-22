import { ApiProperty } from '@nestjs/swagger';
import { PerfilUsuario } from '@prisma/client';
import { IsEnum } from 'class-validator';

export class AtualizarPerfilDto {
  @ApiProperty({
    enum: PerfilUsuario,
    example: PerfilUsuario.MODERADOR,
    description: 'Novo perfil atribuído à conta pelo administrador.',
  })
  @IsEnum(PerfilUsuario)
  perfil: PerfilUsuario;
}
