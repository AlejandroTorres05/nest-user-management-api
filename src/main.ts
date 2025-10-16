import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppLogger } from './common/logger/logger.service';
import { CryptoInterceptor } from './common/interceptors/crypto.interceptor';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule,{
    bufferLogs: true,
  });
  app.useLogger(app.get(AppLogger));
  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalInterceptors(app.get(CryptoInterceptor));
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
