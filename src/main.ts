import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

/**
 * 引导 NestJS 应用程序启动的异步函数。
 * 该函数负责创建 NestJS 应用实例并启动监听指定端口。
 */
async function bootstrap() {
  // 使用 NestFactory 创建一个 NestJS 应用实例，传入根模块 AppModule
  const app = await NestFactory.create(AppModule, { abortOnError: false });
  app.useGlobalPipes(new ValidationPipe());
  // 让应用监听端口，优先使用环境变量中的 PORT，如果未设置则使用默认端口 3001
  await app.listen(process.env.PORT ?? 3001);
}

// 调用 bootstrap 函数启动应用
bootstrap();
