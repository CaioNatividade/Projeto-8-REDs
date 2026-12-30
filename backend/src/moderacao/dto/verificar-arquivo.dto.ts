import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { StatusVerificacao } from '@prisma/client';
import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';

const STATUS_VERIFICACAO_RESULTADO = [
  StatusVerificacao.LIBERADO,
  StatusVerificacao.REPROVADO,
] as const;

export type StatusVerificacaoResultado =
  (typeof STATUS_VERIFICACAO_RESULTADO)[number];

export class VerificarArquivoDto {
  @ApiProperty({
    enum: STATUS_VERIFICACAO_RESULTADO,
    example: StatusVerificacao.LIBERADO,
  })
  @IsIn(STATUS_VERIFICACAO_RESULTADO)
  status!: StatusVerificacaoResultado;

  @ApiPropertyOptional({
    example: 'Arquivo PDF conferido e livre de erros.',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  detalhes?: string;
}
