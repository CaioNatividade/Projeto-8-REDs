import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { BnccService } from './bncc.service.js';

@ApiTags('BNCC')
@Controller('bncc')
export class BnccController {
  constructor(private readonly bnccService: BnccService) {}

  @Get('habilidades')
  @ApiOperation({
    summary: 'Autocompletar e consulta de habilidades da BNCC (US01)',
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
    description: 'Nome do componente curricular (ex.: Ciências)',
  })
  buscarHabilidades(
    @Query('q') q?: string,
    @Query('componente') componente?: string,
  ) {
    return this.bnccService.buscarHabilidades(q, componente);
  }

  @Get('componentes')
  @ApiOperation({ summary: 'Lista componentes curriculares cadastrados' })
  listarComponentes() {
    return this.bnccService.listarComponentes();
  }

  @Get('anos')
  @ApiOperation({ summary: 'Lista anos escolares cadastrados' })
  listarAnos() {
    return this.bnccService.listarAnos();
  }
}
