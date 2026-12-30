import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { TipoMidia } from '@prisma/client';
import {
  UsuarioAtual,
  type UsuarioAutenticado,
} from '../auth/decorators/usuario-atual.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { AtualizarRecursoDto } from './dto/atualizar-recurso.dto.js';
import { CriarRecursoDto } from './dto/criar-recurso.dto.js';
import { RecursosService } from './recursos.service.js';

@ApiTags('Recursos')
@Controller('recursos')
export class RecursosController {
  constructor(
    private readonly recursosService: RecursosService,
    private readonly jwtService: JwtService,
  ) {}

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

  @Get('meus')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Lista todos os recursos submetidos pelo usuário autenticado',
  })
  listarMeus(@UsuarioAtual() usuario: UsuarioAutenticado) {
    return this.recursosService.listarMeus(usuario.sub);
  }

  @Get(':id')
  @ApiBearerAuth()
  @ApiOperation({
    summary:
      'Consulta detalhe de um RED (público se aprovado/liberado; completo para autor, curador, moderador ou admin)',
  })
  @ApiNotFoundResponse({ description: 'Recurso não encontrado ou indisponível.' })
  async buscarPorId(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Headers('authorization') authHeader?: string,
  ) {
    let usuario: UsuarioAutenticado | undefined;
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.slice(7).trim();
      try {
        usuario = await this.jwtService.verifyAsync<UsuarioAutenticado>(token);
      } catch {
        usuario = undefined;
      }
    }

    return this.recursosService.buscarPorId(id, usuario);
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary:
      'Submete novo RED com material (ARQUIVO ou LINK), licença e habilidades BNCC (US02)',
  })
  @ApiResponse({ status: 201, description: 'Recurso submetido para curadoria.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos ou inconsistentes.' })
  criar(
    @UsuarioAtual() usuario: UsuarioAutenticado,
    @Body() dto: CriarRecursoDto,
  ) {
    return this.recursosService.criar(usuario.sub, dto);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Atualiza um recurso do próprio autor (ou ADMIN)',
  })
  atualizar(
    @Param('id', new ParseUUIDPipe()) id: string,
    @UsuarioAtual() usuario: UsuarioAutenticado,
    @Body() dto: AtualizarRecursoDto,
  ) {
    return this.recursosService.atualizar(id, usuario, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Exclui um recurso do próprio autor (ou ADMIN)',
  })
  excluir(
    @Param('id', new ParseUUIDPipe()) id: string,
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ) {
    return this.recursosService.excluir(id, usuario);
  }
}
