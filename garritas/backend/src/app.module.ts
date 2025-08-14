import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnimalsModule } from './modules/animals.module';
import { ApplicationsModule } from './modules/applications.module';
import { DonationsModule } from './modules/donations.module';
import { MedicalRecordsModule } from './modules/medical-records.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST', 'localhost'),
        port: configService.get('DB_PORT', 5432),
        username: configService.get('DB_USERNAME', 'garritas_user'),
        password: configService.get('DB_PASSWORD', 'garritas_password'),
        database: configService.get('DB_DATABASE', 'garritas_db'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: configService.get('NODE_ENV') !== 'production',
        logging: configService.get('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),
    AnimalsModule,
    ApplicationsModule,
    DonationsModule,
    MedicalRecordsModule,
  ],
})
export class AppModule {} 