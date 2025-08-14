import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';
import { AnimalsService } from '../services/animals.service';
import { CreateAnimalDto } from '../dto/create-animal.dto';
import { Animal, AnimalType, AnimalStatus } from '../entities/animal.entity';

@ApiTags('Animales')
@Controller('animals')
export class AnimalsController {
  constructor(private readonly animalsService: AnimalsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo animal' })
  @ApiResponse({
    status: 201,
    description: 'Animal creado exitosamente',
    type: Animal,
  })
  create(@Body() createAnimalDto: CreateAnimalDto): Promise<Animal> {
    return this.animalsService.create(createAnimalDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los animales' })
  @ApiQuery({ name: 'type', enum: AnimalType, required: false })
  @ApiQuery({ name: 'status', enum: AnimalStatus, required: false })
  @ApiQuery({ name: 'needs_donations', type: Boolean, required: false })
  @ApiResponse({
    status: 200,
    description: 'Lista de animales',
    type: [Animal],
  })
  findAll(
    @Query('type') type?: AnimalType,
    @Query('status') status?: AnimalStatus,
    @Query('needs_donations') needsDonations?: boolean,
  ): Promise<Animal[]> {
    return this.animalsService.findAll({
      type,
      status,
      needs_donations: needsDonations,
    });
  }

  @Get('available')
  @ApiOperation({ summary: 'Obtener animales disponibles para adopción' })
  @ApiResponse({
    status: 200,
    description: 'Animales disponibles para adopción',
    type: [Animal],
  })
  getAvailableForAdoption(): Promise<Animal[]> {
    return this.animalsService.getAvailableForAdoption();
  }

  @Get('donations')
  @ApiOperation({ summary: 'Obtener animales que necesitan donaciones' })
  @ApiResponse({
    status: 200,
    description: 'Animales que necesitan donaciones',
    type: [Animal],
  })
  getNeedingDonations(): Promise<Animal[]> {
    return this.animalsService.getNeedingDonations();
  }

  @Get('search')
  @ApiOperation({ summary: 'Buscar animales por nombre, raza o descripción' })
  @ApiQuery({ name: 'q', description: 'Término de búsqueda' })
  @ApiResponse({
    status: 200,
    description: 'Resultados de la búsqueda',
    type: [Animal],
  })
  searchAnimals(@Query('q') searchTerm: string): Promise<Animal[]> {
    return this.animalsService.searchAnimals(searchTerm);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un animal por ID' })
  @ApiParam({ name: 'id', description: 'ID del animal' })
  @ApiResponse({
    status: 200,
    description: 'Detalles del animal',
    type: Animal,
  })
  @ApiResponse({
    status: 404,
    description: 'Animal no encontrado',
  })
  findOne(@Param('id') id: string): Promise<Animal> {
    return this.animalsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un animal' })
  @ApiParam({ name: 'id', description: 'ID del animal' })
  @ApiResponse({
    status: 200,
    description: 'Animal actualizado exitosamente',
    type: Animal,
  })
  @ApiResponse({
    status: 404,
    description: 'Animal no encontrado',
  })
  update(
    @Param('id') id: string,
    @Body() updateAnimalDto: Partial<CreateAnimalDto>,
  ): Promise<Animal> {
    return this.animalsService.update(id, updateAnimalDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un animal' })
  @ApiParam({ name: 'id', description: 'ID del animal' })
  @ApiResponse({
    status: 200,
    description: 'Animal eliminado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Animal no encontrado',
  })
  remove(@Param('id') id: string): Promise<void> {
    return this.animalsService.remove(id);
  }
} 