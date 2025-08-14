import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Animal, AnimalStatus, AnimalType } from '../entities/animal.entity';
import { CreateAnimalDto } from '../dto/create-animal.dto';

@Injectable()
export class AnimalsService {
  constructor(
    @InjectRepository(Animal)
    private animalsRepository: Repository<Animal>,
  ) {}

  async create(createAnimalDto: CreateAnimalDto): Promise<Animal> {
    const animal = this.animalsRepository.create(createAnimalDto);
    return await this.animalsRepository.save(animal);
  }

  async findAll(filters?: {
    type?: AnimalType;
    status?: AnimalStatus;
    needs_donations?: boolean;
  }): Promise<Animal[]> {
    const query = this.animalsRepository.createQueryBuilder('animal');

    if (filters?.type) {
      query.andWhere('animal.type = :type', { type: filters.type });
    }

    if (filters?.status) {
      query.andWhere('animal.status = :status', { status: filters.status });
    }

    if (filters?.needs_donations !== undefined) {
      query.andWhere('animal.needs_donations = :needs_donations', {
        needs_donations: filters.needs_donations,
      });
    }

    query.orderBy('animal.created_at', 'DESC');

    return await query.getMany();
  }

  async findOne(id: string): Promise<Animal> {
    const animal = await this.animalsRepository.findOne({
      where: { id },
      relations: ['donations', 'applications', 'medical_records'],
    });

    if (!animal) {
      throw new NotFoundException(`Animal con ID ${id} no encontrado`);
    }

    return animal;
  }

  async update(id: string, updateData: Partial<CreateAnimalDto>): Promise<Animal> {
    const animal = await this.findOne(id);
    
    Object.assign(animal, updateData);
    
    return await this.animalsRepository.save(animal);
  }

  async remove(id: string): Promise<void> {
    const animal = await this.findOne(id);
    await this.animalsRepository.remove(animal);
  }

  async getAvailableForAdoption(): Promise<Animal[]> {
    return await this.animalsRepository.find({
      where: { status: AnimalStatus.AVAILABLE },
      order: { created_at: 'DESC' },
    });
  }

  async getNeedingDonations(): Promise<Animal[]> {
    return await this.animalsRepository.find({
      where: { needs_donations: true },
      relations: ['donations'],
      order: { created_at: 'DESC' },
    });
  }

  async updateDonationAmount(id: string, amount: number): Promise<Animal> {
    const animal = await this.findOne(id);
    animal.donation_raised = (animal.donation_raised || 0) + amount;
    return await this.animalsRepository.save(animal);
  }

  async searchAnimals(searchTerm: string): Promise<Animal[]> {
    return await this.animalsRepository
      .createQueryBuilder('animal')
      .where('LOWER(animal.name) LIKE LOWER(:searchTerm)', {
        searchTerm: `%${searchTerm}%`,
      })
      .orWhere('LOWER(animal.breed) LIKE LOWER(:searchTerm)', {
        searchTerm: `%${searchTerm}%`,
      })
      .orWhere('LOWER(animal.description) LIKE LOWER(:searchTerm)', {
        searchTerm: `%${searchTerm}%`,
      })
      .orderBy('animal.created_at', 'DESC')
      .getMany();
  }
} 