import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class LicencasService {
  constructor(private readonly prisma: PrismaService) {}

  listar() {
    return this.prisma.licenca.findMany({
      orderBy: { codigo: 'asc' },
    });
  }
}
