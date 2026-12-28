import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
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
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { PerfisGuard } from '../auth/guards/perfis.guard.js';
import { AtualizarPerfilDto } from './dto/atualizar-perfil.dto.js';
import { UsuariosService } from './usuarios.service.js';

@ApiTags('Usuários (Admin)')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PerfisGuard)
@Perfis(PerfilUsuario.ADMIN)
@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get()
  @ApiOperation({ summary: 'Lista usuários e perfis (restrito ao ADMIN)' })
  listar() {
    return this.usuariosService.listar();
  }

  @Patch(':id/perfil')
  @ApiOperation({
    summary: 'Atribui ou altera o perfil de um usuário (restrito ao ADMIN)',
  })
  @ApiResponse({ status: 200, description: 'Perfil atualizado.' })
  @ApiResponse({
    status: 400,
    description: 'Tentativa de remover o último administrador ativo.',
  })
  @ApiResponse({ status: 403, description: 'Acesso restrito ao perfil ADMIN.' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado.' })
  atualizarPerfil(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: AtualizarPerfilDto,
  ) {
    return this.usuariosService.atualizarPerfil(id, dto.perfil);
  }
}
