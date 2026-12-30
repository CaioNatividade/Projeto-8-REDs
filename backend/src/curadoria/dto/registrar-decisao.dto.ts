import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { StatusCuradoria } from '@prisma/client';
import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';

const RESULTADOS_DECISAO = [
  StatusCuradoria.APROVADO,
  StatusCuradoria.AJUSTES_SOLICITADOS,
  StatusCuradoria.REJEITADO,
] as const;

export type ResultadoDecisaoCuradoria = (typeof RESULTADOS_DECISAO)[number];

export class RegistrarDecisaoDto {
  @ApiProperty({
    enum: RESULTADOS_DECISAO,
    example: StatusCuradoria.APROVADO,
  })
  @IsIn(RESULTADOS_DECISAO)
  resultado!: ResultadoDecisaoCuradoria;

  @ApiPropertyOptional({
    example: 'Recurso bem estruturado e alinhado à habilidade da BNCC.',
    description:
      'Obrigatória para AJUSTES_SOLICITADOS e REJEITADO; opcional para APROVADO.',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  justificativa?: string;
}
