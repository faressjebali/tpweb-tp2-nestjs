import {
  MiddlewareConsumer,
  Module,
  NestModule,
  ValidationPipe,
} from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CommonModule } from './common/common.module.js';
import { DemoModule } from './demo/demo.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthMiddleware } from './common/middlewares/auth.middleware.js';
import { CvModule } from './cv/cv.module.js';
import { SkillModule } from './skill/skill.module.js';
import { TodoController } from './todo/todo.controller.js';
import { TodoModule } from './todo/todo.module.js';
import { UserModule } from './user/user.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.getOrThrow('DB_HOST'),
        port: Number(configService.getOrThrow('DB_PORT')),
        username: configService.getOrThrow('DB_USER'),
        password: configService.getOrThrow('DB_PASSWORD'),
        database: configService.getOrThrow('DB_NAME'),
        // MySQL stocke les dates en UTC : sans cela le driver les lit en heure locale.
        timezone: 'Z',
        autoLoadEntities: true,
        // Pratique en développement uniquement : à remplacer par des migrations en production.
        synchronize: true,
      }),
      inject: [ConfigService],
    }),
    CommonModule,
    DemoModule,
    TodoModule,
    UserModule,
    SkillModule,
    CvModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    // Uniquement le contrôleur Todo de la partie persistance (v2).
    consumer.apply(AuthMiddleware).forRoutes(TodoController);
  }
}
