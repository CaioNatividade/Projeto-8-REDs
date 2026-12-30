import { Module } from '@nestjs/common';
import { LicencasController } from './licencas.controller.js';
import { LicencasService } from './licencas.service.js';

@Module({
  controllers: [LicencasController],
  providers: [LicencasService],
})
export class LicencasModule {}
