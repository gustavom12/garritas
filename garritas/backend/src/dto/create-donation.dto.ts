import { IsString, IsOptional, IsNumber, IsEmail, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateDonationDto {
  @ApiProperty({ description: 'Monto de la donación', example: 1500.50 })
  @IsNumber()
  @Min(1)
  amount: number;

  @ApiProperty({ description: 'Nombre del donante', example: 'Juan Pérez' })
  @IsString()
  donor_name: string;

  @ApiPropertyOptional({ description: 'Email del donante', example: 'juan@email.com' })
  @IsOptional()
  @IsEmail()
  donor_email?: string;

  @ApiPropertyOptional({ description: 'Teléfono del donante', example: '+54 9 11 1234-5678' })
  @IsOptional()
  @IsString()
  donor_phone?: string;

  @ApiPropertyOptional({ description: 'Mensaje del donante', example: 'Espero que Luna se recupere pronto' })
  @IsOptional()
  @IsString()
  message?: string;

  @ApiPropertyOptional({ description: 'Método de pago', example: 'MercadoPago' })
  @IsOptional()
  @IsString()
  payment_method?: string;

  @ApiProperty({ description: 'ID del animal beneficiario', example: 'uuid-del-animal' })
  @IsString()
  animal_id: string;
} 