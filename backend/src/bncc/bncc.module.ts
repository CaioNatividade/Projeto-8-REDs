import { Module } from '@nestjs/common';
import { BnccController } from './bncc.controller.js';
import { BnccService } from './bncc.service.js';

@Module({
  controllers: [BnccController],
  providers: [BnccService],
})
export class BnccModule {}
