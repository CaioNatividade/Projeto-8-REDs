import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PerfilUsuario } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CadastroDto } from './dto/cadastro.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { gerarHashSenha, verificarSenha } from './senha.util.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async cadastrar(dto: CadastroDto) {
    const emailNormalizado = dto.email.trim().toLowerCase();
    const existente = await this.prisma.usuario.findUnique({
      where: { email: emailNormalizado },
      select: { id: true },
    });

    if (existente) {
      throw new ConflictException('Já existe uma conta com este e-mail.');
    }

    const usuario = await this.prisma.usuario.create({
      data: {
        nome: dto.nome.trim(),
        email: emailNormalizado,
        senhaHash: gerarHashSenha(dto.senha),
        perfil: PerfilUsuario.DOCENTE,
      },
      select: {
        id: true,
        nome: true,
        email: true,
        perfil: true,
      },
    });

    return this.gerarRespostaAuth(usuario);
  }

  async login(dto: LoginDto) {
    const emailNormalizado = dto.email.trim().toLowerCase();
    const usuario = await this.prisma.usuario.findUnique({
      where: { email: emailNormalizado },
    });

    if (!usuario || !verificarSenha(dto.senha, usuario.senhaHash)) {
      throw new UnauthorizedException('E-mail ou senha inválidos.');
    }

    return this.gerarRespostaAuth({
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      perfil: usuario.perfil,
    });
  }

  async buscarPerfil(usuarioId: string) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id: usuarioId },
      select: {
        id: true,
        nome: true,
        email: true,
        perfil: true,
      },
    });

    if (!usuario) {
      throw new UnauthorizedException('Usuário não encontrado.');
    }

    return usuario;
  }

  private async gerarRespostaAuth(usuario: {
    id: string;
    nome: string;
    email: string;
    perfil: PerfilUsuario;
  }) {
    const accessToken = await this.jwtService.signAsync({
      sub: usuario.id,
      email: usuario.email,
      nome: usuario.nome,
      perfil: usuario.perfil,
    });

    return {
      accessToken,
      usuario,
    };
  }
}
