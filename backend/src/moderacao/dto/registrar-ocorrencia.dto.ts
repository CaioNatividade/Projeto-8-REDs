import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TipoOcorrenciaModeracao } from '@prisma/client';
import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class RegistrarOcorrenciaDto {
  @ApiProperty({
    enum: TipoOcorrenciaModeracao,
    example: TipoOcorrenciaModeracao.LINK_QUEBRADO,
  })
  @IsEnum(TipoOcorrenciaModeracao)
  tipo!: TipoOcorrenciaModeracao;

  @ApiProperty({ example: 'BLOQUEAR_RECURSO' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  acao!: string;

  @ApiProperty({ example: 'Link externo retornando erro 404.' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  detalhes!: string;

  @ApiPropertyOptional({
    description:
      'Se informado, atualiza bloqueadoModeracao na mesma transação.',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  bloqueadoModeracao?: boolean;
}
