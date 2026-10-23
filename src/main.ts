import { VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  app.enableVersioning({ type: VersioningType.URI });
  const configService = app.get(ConfigService);
  await app.listen(Number(configService.getOrThrow('PORT')));
}
await bootstrap();
