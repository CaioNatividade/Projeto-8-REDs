import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiQuery,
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
import { RegistrarOcorrenciaDto } from './dto/registrar-ocorrencia.dto.js';
import { VerificarArquivoDto } from './dto/verificar-arquivo.dto.js';
import { ModeracaoService } from './moderacao.service.js';

@ApiTags('Moderação')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PerfisGuard)
@Perfis(PerfilUsuario.MODERADOR, PerfilUsuario.ADMIN)
@Controller('moderacao')
export class ModeracaoController {
  constructor(private readonly moderacaoService: ModeracaoService) {}

  @Get('recursos')
  @ApiOperation({
    summary: 'Lista recursos para verificação técnica e moderação (US11)',
  })
  @ApiQuery({ name: 'pendentesVerificacao', required: false, example: 'true' })
  @ApiQuery({ name: 'bloqueados', required: false, example: 'false' })
  listarRecursos(
    @Query('pendentesVerificacao') pendentesVerificacao?: string,
    @Query('bloqueados') bloqueados?: string,
  ) {
    return this.moderacaoService.listarRecursos({
      pendentesVerificacao: pendentesVerificacao === 'true',
      bloqueados: bloqueados === 'true',
    });
  }

  @Post('recursos/:id/ocorrencias')
  @ApiOperation({
    summary:
      'Registra ocorrência de moderação (spam, link quebrado ou anexo) e opcionalmente bloqueia/desbloqueia o RED (US11)',
  })
  @ApiResponse({ status: 201, description: 'Ocorrência registrada.' })
  registrarOcorrencia(
    @Param('id', new ParseUUIDPipe()) id: string,
    @UsuarioAtual() usuario: UsuarioAutenticado,
    @Body() dto: RegistrarOcorrenciaDto,
  ) {
    return this.moderacaoService.registrarOcorrencia(id, usuario.sub, dto);
  }

  @Patch('recursos/:id/verificacao')
  @ApiOperation({
    summary: 'Libera ou reprova a verificação técnica de um anexo (US11)',
  })
  @ApiResponse({ status: 200, description: 'Verificação atualizada.' })
  @ApiResponse({
    status: 400,
    description: 'Recurso não possui origem ARQUIVO.',
  })
  verificarArquivo(
    @Param('id', new ParseUUIDPipe()) id: string,
    @UsuarioAtual() usuario: UsuarioAutenticado,
    @Body() dto: VerificarArquivoDto,
  ) {
    return this.moderacaoService.verificarArquivo(id, usuario.sub, dto);
  }
}
