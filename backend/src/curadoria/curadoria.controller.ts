import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { PerfilUsuario } from '@prisma/client';
import { Perfis } from '../auth/decorators/perfis.decorator.js';
import {
  UsuarioAtual,
  type UsuarioAutenticado,
} from '../auth/decorators/usuario-atual.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { PerfisGuard } from '../auth/guards/perfis.guard.js';
import { CuradoriaService } from './curadoria.service.js';
import { RegistrarDecisaoDto } from './dto/registrar-decisao.dto.js';

@ApiTags('Curadoria')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PerfisGuard)
@Perfis(PerfilUsuario.CURADOR, PerfilUsuario.ADMIN)
@Controller('curadoria')
export class CuradoriaController {
  constructor(private readonly curadoriaService: CuradoriaService) {}

  @Get('pendencias')
  @ApiOperation({
    summary: 'Lista recursos pendentes de análise pedagógica (US06)',
  })
  listarPendencias() {
    return this.curadoriaService.listarPendencias();
  }

  @Post('recursos/:id/decisoes')
  @ApiOperation({
    summary:
      'Registra decisão da curadoria (APROVADO com selo, AJUSTES_SOLICITADOS ou REJEITADO) (US07, US08)',
  })
  @ApiResponse({ status: 201, description: 'Decisão registrada.' })
  @ApiResponse({
    status: 400,
    description:
      'Arquivo ainda pendente de verificação ou justificativa ausente.',
  })
  registrarDecisao(
    @Param('id', new ParseUUIDPipe()) id: string,
    @UsuarioAtual() usuario: UsuarioAutenticado,
    @Body() dto: RegistrarDecisaoDto,
  ) {
    return this.curadoriaService.registrarDecisao(id, usuario.sub, dto);
  }
}
