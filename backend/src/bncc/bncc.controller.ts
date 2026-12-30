import { Controller, Get, Param, Query } from '@nestjs/common';
import {
  ApiNotFoundResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { DocumentoBncc, EtapaBncc } from '@prisma/client';
import { BnccService } from './bncc.service.js';

@ApiTags('BNCC')
@Controller('bncc')
export class BnccController {
  constructor(private readonly bnccService: BnccService) {}

  @Get('habilidades')
  @ApiOperation({
    summary: 'Autocompletar e consulta de habilidades da BNCC vigente (US01)',
  })
  @ApiQuery({
    name: 'q',
    required: false,
    description: 'Prefixo do código (ex.: EF06CI) ou termo da descrição',
    example: 'EF06CI',
  })
  @ApiQuery({
    name: 'componente',
    required: false,
    description: 'Nome ou slug do componente curricular (ex.: Ciências)',
  })
  @ApiQuery({
    name: 'etapa',
    required: false,
    enum: EtapaBncc,
    description: 'Etapa da Educação Básica',
  })
  @ApiQuery({
    name: 'documento',
    required: false,
    enum: DocumentoBncc,
    description: 'Documento normativo (BNCC_2018 ou COMPUTACAO_2022)',
  })
  @ApiQuery({
    name: 'area',
    required: false,
    description: 'Nome ou slug da área do conhecimento',
  })
  @ApiQuery({
    name: 'campoExperiencia',
    required: false,
    description: 'Nome, sigla ou slug do campo de experiência (EI)',
  })
  @ApiQuery({
    name: 'ano',
    required: false,
    description: 'Rótulo (ex.: 6º ano) ou código do recorte temporal (ex.: ef-06)',
  })
  @ApiQuery({
    name: 'limite',
    required: false,
    description: 'Quantidade máxima de resultados (1 a 100; padrão 20)',
    example: '20',
  })
  buscarHabilidades(
    @Query('q') q?: string,
    @Query('componente') componente?: string,
    @Query('etapa') etapa?: string,
    @Query('documento') documento?: string,
    @Query('area') area?: string,
    @Query('campoExperiencia') campoExperiencia?: string,
    @Query('ano') ano?: string,
    @Query('limite') limite?: string,
  ) {
    return this.bnccService.buscarHabilidades({
      termo: q,
      componente,
      etapa,
      documento,
      area,
      campoExperiencia,
      ano,
      limite,
    });
  }

  @Get('habilidades/:codigo')
  @ApiOperation({
    summary: 'Consulta detalhada de uma habilidade BNCC pelo código',
  })
  @ApiParam({
    name: 'codigo',
    example: 'EF06CI05',
    description: 'Código oficial da habilidade BNCC',
  })
  @ApiNotFoundResponse({ description: 'Habilidade BNCC não encontrada' })
  buscarPorCodigo(@Param('codigo') codigo: string) {
    return this.bnccService.buscarPorCodigo(codigo);
  }

  @Get('componentes')
  @ApiOperation({ summary: 'Lista componentes curriculares cadastrados' })
  @ApiQuery({
    name: 'todos',
    required: false,
    description:
      'Use true para incluir componentes exclusivos do Ensino Médio sem códigos próprios',
    example: 'false',
  })
  listarComponentes(@Query('todos') todos?: string) {
    return this.bnccService.listarComponentes(todos === 'true');
  }

  @Get('areas')
  @ApiOperation({ summary: 'Lista áreas do conhecimento cadastradas (EF e EM)' })
  @ApiQuery({
    name: 'etapa',
    required: false,
    enum: EtapaBncc,
    description: 'Filtra áreas pela etapa',
  })
  listarAreas(@Query('etapa') etapa?: string) {
    return this.bnccService.listarAreas(etapa);
  }

  @Get('campos-experiencia')
  @ApiOperation({
    summary: 'Lista campos de experiência cadastrados (Educação Infantil)',
  })
  listarCamposExperiencia() {
    return this.bnccService.listarCamposExperiencia();
  }

  @Get('anos')
  @ApiOperation({
    summary: 'Lista faixas etárias, anos escolares e recorte do Ensino Médio',
  })
  @ApiQuery({
    name: 'etapa',
    required: false,
    description: 'Filtra por etapa (ex.: Ensino Fundamental ou ENSINO_FUNDAMENTAL)',
  })
  listarAnos(@Query('etapa') etapa?: string) {
    return this.bnccService.listarAnos(etapa);
  }
}
