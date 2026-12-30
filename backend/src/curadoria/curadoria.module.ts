import { Module } from '@nestjs/common';
import { CuradoriaController } from './curadoria.controller.js';
import { CuradoriaService } from './curadoria.service.js';

@Module({
  controllers: [CuradoriaController],
  providers: [CuradoriaService],
})
export class CuradoriaModule {}
