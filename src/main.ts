import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const portEnv = process.env.HTTP_PORT ?? process.env.PORT;
  const port = portEnv ? Number(portEnv) : 3000;
  await app.listen(Number.isFinite(port) ? port : 3000);
}
void bootstrap();
