import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import * as express from 'express';
import * as ngrok from '@ngrok/ngrok';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');
  const PORT = process.env.PORT || 3000;

  app.enableCors()
  // Stripe webhook must use raw body parser
  app.use('/stripe/webhook', express.raw({ type: 'application/json' }));

  // Start the NestJS server
  await app.listen(PORT);
  logger.log(`🚀 Application running on: http://localhost:${PORT}`);

  // --- NGROK INTEGRATION START ---
  if (process.env.NGROK_AUTHTOKEN) {
    try {
      const listener = await ngrok.forward({
        addr: PORT,
        authtoken_from_env: true, 
      });

      const publicUrl = listener.url();
      logger.log(`🌍 Ngrok tunnel established at: ${publicUrl}`);
    } catch (error) {
      logger.error('❌ Failed to start ngrok tunnel', error);
    }
  } else {
    logger.warn('⚠️ NGROK_AUTHTOKEN not set — skipping ngrok tunnel.');
  }
  
}

bootstrap();
