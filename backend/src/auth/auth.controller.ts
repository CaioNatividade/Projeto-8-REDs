import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthService } from './auth.service.js';
import {
  UsuarioAtual,
  type UsuarioAutenticado,
} from './decorators/usuario-atual.decorator.js';
import { CadastroDto } from './dto/cadastro.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';

@ApiTags('Autenticação')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('cadastro')
  @ApiOperation({
    summary: 'Cadastro público de docente (cria sempre com perfil DOCENTE)',
  })
  @ApiResponse({ status: 201, description: 'Conta criada e token emitido.' })
  @ApiResponse({ status: 409, description: 'E-mail já cadastrado.' })
  cadastrar(@Body() dto: CadastroDto) {
    return this.authService.cadastrar(dto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Autentica usuário e retorna token JWT' })
  @ApiResponse({ status: 200, description: 'Login realizado com sucesso.' })
  @ApiResponse({ status: 401, description: 'Credenciais inválidas.' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Retorna dados do usuário autenticado' })
  me(@UsuarioAtual() usuario: UsuarioAutenticado) {
    return this.authService.buscarPerfil(usuario.sub);
  }
}
