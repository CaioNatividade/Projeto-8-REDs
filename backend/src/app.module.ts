import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { BnccModule } from './bncc/bncc.module.js';
import { CuradoriaModule } from './curadoria/curadoria.module.js';
import { HealthModule } from './health/health.module.js';
import { LicencasModule } from './licencas/licencas.module.js';
import { ModeracaoModule } from './moderacao/moderacao.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { RecursosModule } from './recursos/recursos.module.js';
import { UsuariosModule } from './usuarios/usuarios.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'backend',
    }),
    PrismaModule,
    AuthModule,
    UsuariosModule,
    HealthModule,
    BnccModule,
    LicencasModule,
    RecursosModule,
    CuradoriaModule,
    ModeracaoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
