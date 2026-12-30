import { PartialType } from '@nestjs/swagger';
import { CriarRecursoDto } from './criar-recurso.dto.js';

export class AtualizarRecursoDto extends PartialType(CriarRecursoDto) {}
