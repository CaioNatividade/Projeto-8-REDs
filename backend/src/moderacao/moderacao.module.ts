import { Module } from '@nestjs/common';
import { ModeracaoController } from './moderacao.controller.js';
import { ModeracaoService } from './moderacao.service.js';

@Module({
  controllers: [ModeracaoController],
  providers: [ModeracaoService],
})
export class ModeracaoModule {}
