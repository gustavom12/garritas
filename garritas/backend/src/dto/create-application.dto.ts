import { IsString, IsEnum, IsOptional, IsInt, IsBoolean, IsEmail, Min, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ApplicationType } from '../entities/application.entity';

export class CreateApplicationDto {
  @ApiProperty({ description: 'Tipo de aplicación', enum: ApplicationType, example: ApplicationType.ADOPTION })
  @IsEnum(ApplicationType)
  type: ApplicationType;

  @ApiProperty({ description: 'Nombre completo', example: 'María González' })
  @IsString()
  applicant_name: string;

  @ApiProperty({ description: 'Email', example: 'maria@email.com' })
  @IsEmail()
  applicant_email: string;

  @ApiProperty({ description: 'Teléfono', example: '+54 9 11 1234-5678' })
  @IsString()
  applicant_phone: string;

  @ApiProperty({ description: 'Dirección completa', example: 'Av. Corrientes 1234, CABA, Argentina' })
  @IsString()
  address: string;

  @ApiProperty({ description: 'Edad', example: 28, minimum: 18, maximum: 100 })
  @IsInt()
  @Min(18)
  @Max(100)
  age: number;

  @ApiPropertyOptional({ description: 'Experiencia previa con mascotas' })
  @IsOptional()
  @IsString()
  previous_experience?: string;

  @ApiProperty({ description: 'Razón para adoptar/transitar', example: 'Quiero brindar un hogar lleno de amor' })
  @IsString()
  reason: string;

  @ApiProperty({ description: 'Tipo de vivienda', example: 'Departamento' })
  @IsString()
  housing_type: string;

  @ApiPropertyOptional({ description: 'Tiene patio', example: false })
  @IsOptional()
  @IsBoolean()
  has_yard?: boolean;

  @ApiPropertyOptional({ description: 'Otros animales en el hogar' })
  @IsOptional()
  @IsString()
  other_pets?: string;

  @ApiPropertyOptional({ description: 'Miembros de la familia' })
  @IsOptional()
  @IsString()
  family_members?: string;

  @ApiPropertyOptional({ description: 'Disponibilidad de tiempo' })
  @IsOptional()
  @IsString()
  time_availability?: string;

  @ApiPropertyOptional({ description: 'Comentarios adicionales' })
  @IsOptional()
  @IsString()
  additional_comments?: string;

  @ApiProperty({ description: 'ID del animal', example: 'uuid-del-animal' })
  @IsString()
  animal_id: string;
} 