import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS for frontend
  app.enableCors({
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Garritas API')
    .setDescription('API para la gestión de animales perdidos, adopciones y donaciones')
    .setVersion('1.0')
    .addTag('Animales', 'Gestión de animales')
    .addTag('Aplicaciones', 'Postulaciones para adopción y tránsito')
    .addTag('Donaciones', 'Sistema de donaciones')
    .addTag('Registros Médicos', 'Historial clínico de animales')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'Garritas API Documentation',
    customfavIcon: '🐾',
    customCss: `
      .topbar-wrapper .link { 
        content: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>'); 
        width: 40px; 
        height: 40px; 
      }
      .swagger-ui .topbar { 
        background-color: #10b981; 
      }
    `,
  });

  const port = process.env.PORT || 3001;
  await app.listen(port);
  
  console.log(`🐾 Garritas API running on: http://localhost:${port}`);
  console.log(`📚 Swagger docs available at: http://localhost:${port}/api/docs`);
}

bootstrap(); 