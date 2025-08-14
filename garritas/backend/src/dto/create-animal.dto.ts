import { IsString, IsEnum, IsOptional, IsInt, IsBoolean, IsNumber, IsArray, Min, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AnimalType, AnimalSize, AnimalStatus } from '../entities/animal.entity';

export class CreateAnimalDto {
  @ApiProperty({ description: 'Nombre del animal', example: 'Luna' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Tipo de animal', enum: AnimalType, example: AnimalType.DOG })
  @IsEnum(AnimalType)
  type: AnimalType;

  @ApiPropertyOptional({ description: 'Raza del animal', example: 'Golden Retriever' })
  @IsOptional()
  @IsString()
  breed?: string;

  @ApiPropertyOptional({ description: 'Edad en años', example: 3, minimum: 0, maximum: 30 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(30)
  age?: number;

  @ApiProperty({ description: 'Tamaño del animal', enum: AnimalSize, example: AnimalSize.MEDIUM })
  @IsEnum(AnimalSize)
  size: AnimalSize;

  @ApiPropertyOptional({ description: 'Color del animal', example: 'Dorado' })
  @IsOptional()
  @IsString()
  color?: string;

  @ApiPropertyOptional({ description: 'Descripción del animal', example: 'Perro muy cariñoso y juguetón' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'URL de la foto principal' })
  @IsOptional()
  @IsString()
  photo_url?: string;

  @ApiPropertyOptional({ description: 'URLs de fotos adicionales' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  additional_photos?: string[];

  @ApiPropertyOptional({ description: 'Estado del animal', enum: AnimalStatus, example: AnimalStatus.AVAILABLE })
  @IsOptional()
  @IsEnum(AnimalStatus)
  status?: AnimalStatus;

  @ApiPropertyOptional({ description: 'Ubicación actual', example: 'Buenos Aires, Argentina' })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional({ description: 'Información de contacto', example: 'WhatsApp: +54 9 11 1234-5678' })
  @IsOptional()
  @IsString()
  contact_info?: string;

  @ApiPropertyOptional({ description: 'Si está esterilizado', example: true })
  @IsOptional()
  @IsBoolean()
  is_sterilized?: boolean;

  @ApiPropertyOptional({ description: 'Si está vacunado', example: true })
  @IsOptional()
  @IsBoolean()
  is_vaccinated?: boolean;

  @ApiPropertyOptional({ description: 'Si es bueno con niños', example: true })
  @IsOptional()
  @IsBoolean()
  good_with_kids?: boolean;

  @ApiPropertyOptional({ description: 'Si es bueno con otros animales', example: true })
  @IsOptional()
  @IsBoolean()
  good_with_animals?: boolean;

  @ApiPropertyOptional({ description: 'Necesidades especiales' })
  @IsOptional()
  @IsString()
  special_needs?: string;

  @ApiPropertyOptional({ description: 'Si necesita donaciones', example: false })
  @IsOptional()
  @IsBoolean()
  needs_donations?: boolean;

  @ApiPropertyOptional({ description: 'Meta de donaciones', example: 5000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  donation_goal?: number;
} 