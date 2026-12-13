import { MiddlewareConsumer,Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BooksModule } from './books/books.module.js';
import { UsersModule } from './users/users.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';

import { BooksController } from './books/books.controller.js';
import { UsersController } from './users/users.controller.js';
import { AuthController } from './auth/auth.controller.js';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { RequestLoggerMiddleware } from './common/middlewares/request-logger.middleware.js';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { envValidationSchema } from './config/env.validation.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envValidationSchema,
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 60
      }
    ]),
    BooksModule, 
    UsersModule, 
    PrismaModule, 
    AuthModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard
    }
  ],
})

export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(RequestLoggerMiddleware)
      .forRoutes(
        AppController,
        BooksController,
        UsersController,
        AuthController
      );
  }
}
