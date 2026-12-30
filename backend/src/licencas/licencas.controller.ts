import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { LicencasService } from './licencas.service.js';

@ApiTags('Licenças')
@Controller('licencas')
export class LicencasController {
  constructor(private readonly licencasService: LicencasService) {}

  @Get()
  @ApiOperation({ summary: 'Lista as licenças disponíveis para submissão (US02)' })
  listar() {
    return this.licencasService.listar();
  }
}
