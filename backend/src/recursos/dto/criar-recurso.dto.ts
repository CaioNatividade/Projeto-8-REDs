import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { OrigemMaterial, TipoMidia } from '@prisma/client';
import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  IsUrl,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CriarRecursoDto {
  @ApiProperty({ example: 'Jogo de Frações com Cartas' })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(200)
  titulo!: string;

  @ApiProperty({
    example: 'Sequência didática com cartas imprimíveis para trabalhar frações equivalentes.',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  @MaxLength(4000)
  descricao!: string;

  @ApiProperty({ enum: TipoMidia, example: TipoMidia.JOGO })
  @IsEnum(TipoMidia)
  tipoMidia!: TipoMidia;

  @ApiProperty({ description: 'ID (UUID) da licença cadastrada' })
  @IsUUID()
  licencaId!: string;

  @ApiProperty({ enum: OrigemMaterial, example: OrigemMaterial.LINK })
  @IsEnum(OrigemMaterial)
  origem!: OrigemMaterial;

  @ApiPropertyOptional({
    example: 'https://exemplo.edu.br/fracoes-cartas',
    description: 'Obrigatório quando origem = LINK (http ou https)',
  })
  @IsOptional()
  @IsUrl({ protocols: ['http', 'https'], require_protocol: true })
  urlExterna?: string;

  @ApiPropertyOptional({
    example: 'reds/2026/fracoes-cartas.pdf',
    description: 'Obrigatório quando origem = ARQUIVO',
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  chaveStorage?: string;

  @ApiPropertyOptional({ example: 'application/pdf' })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  tipoMime?: string;

  @ApiPropertyOptional({ example: 245760 })
  @IsOptional()
  @IsInt()
  @Min(1)
  tamanhoBytes?: number;

  @ApiProperty({
    type: [String],
    example: ['EF04MA09'],
    description: 'Lista com pelo menos um código oficial da BNCC',
  })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  habilidadeCodigos!: string[];
}
