import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { TipoMidia } from '@prisma/client';
import { RecursosService } from './recursos.service.js';

@ApiTags('Recursos')
@Controller('recursos')
export class RecursosController {
  constructor(private readonly recursosService: RecursosService) {}

  @Get()
  @ApiOperation({
    summary: 'Lista REDs aprovados e liberados no catálogo (US01, US03, US04)',
  })
  @ApiQuery({ name: 'habilidade', required: false, example: 'EF06HI07' })
  @ApiQuery({ name: 'disciplina', required: false, example: 'História' })
  @ApiQuery({ name: 'ano', required: false, example: '6º ano' })
  @ApiQuery({ name: 'midia', required: false, enum: TipoMidia })
  listarPublicados(
    @Query('habilidade') habilidade?: string,
    @Query('disciplina') disciplina?: string,
    @Query('ano') ano?: string,
    @Query('midia') midia?: TipoMidia,
  ) {
    return this.recursosService.listarPublicados({
      habilidade,
      disciplina,
      ano,
      midia,
    });
  }
}
