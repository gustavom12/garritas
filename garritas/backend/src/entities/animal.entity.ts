import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Donation } from './donation.entity';
import { Application } from './application.entity';
import { MedicalRecord } from './medical-record.entity';

export enum AnimalType {
  DOG = 'dog',
  CAT = 'cat',
  OTHER = 'other',
}

export enum AnimalStatus {
  AVAILABLE = 'available',
  IN_TRANSIT = 'in_transit',
  ADOPTED = 'adopted',
  MEDICAL_CARE = 'medical_care',
  LOST = 'lost',
}

export enum AnimalSize {
  SMALL = 'small',
  MEDIUM = 'medium',
  LARGE = 'large',
  EXTRA_LARGE = 'extra_large',
}

@Entity('animals')
export class Animal {
  @ApiProperty({ description: 'ID único del animal' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Nombre del animal' })
  @Column({ length: 100 })
  name: string;

  @ApiProperty({ description: 'Tipo de animal', enum: AnimalType })
  @Column({
    type: 'enum',
    enum: AnimalType,
  })
  type: AnimalType;

  @ApiProperty({ description: 'Raza del animal' })
  @Column({ length: 100, nullable: true })
  breed: string;

  @ApiProperty({ description: 'Edad aproximada en años' })
  @Column({ type: 'int', nullable: true })
  age: number;

  @ApiProperty({ description: 'Tamaño del animal', enum: AnimalSize })
  @Column({
    type: 'enum',
    enum: AnimalSize,
  })
  size: AnimalSize;

  @ApiProperty({ description: 'Color del animal' })
  @Column({ length: 100, nullable: true })
  color: string;

  @ApiProperty({ description: 'Descripción del animal' })
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty({ description: 'URL de la foto principal' })
  @Column({ nullable: true })
  photo_url: string;

  @ApiProperty({ description: 'URLs de fotos adicionales' })
  @Column({ type: 'json', nullable: true })
  additional_photos: string[];

  @ApiProperty({ description: 'Estado actual del animal', enum: AnimalStatus })
  @Column({
    type: 'enum',
    enum: AnimalStatus,
    default: AnimalStatus.AVAILABLE,
  })
  status: AnimalStatus;

  @ApiProperty({ description: 'Ubicación actual del animal' })
  @Column({ length: 200, nullable: true })
  location: string;

  @ApiProperty({ description: 'Información de contacto' })
  @Column({ length: 200, nullable: true })
  contact_info: string;

  @ApiProperty({ description: 'Si está castrado/esterilizado' })
  @Column({ default: false })
  is_sterilized: boolean;

  @ApiProperty({ description: 'Si está vacunado' })
  @Column({ default: false })
  is_vaccinated: boolean;

  @ApiProperty({ description: 'Si es apto para niños' })
  @Column({ default: true })
  good_with_kids: boolean;

  @ApiProperty({ description: 'Si es apto para otros animales' })
  @Column({ default: true })
  good_with_animals: boolean;

  @ApiProperty({ description: 'Necesidades especiales' })
  @Column({ type: 'text', nullable: true })
  special_needs: string;

  @ApiProperty({ description: 'Si necesita donaciones' })
  @Column({ default: false })
  needs_donations: boolean;

  @ApiProperty({ description: 'Monto objetivo para donaciones' })
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  donation_goal: number;

  @ApiProperty({ description: 'Monto recaudado en donaciones' })
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  donation_raised: number;

  @OneToMany(() => Donation, (donation) => donation.animal)
  donations: Donation[];

  @OneToMany(() => Application, (application) => application.animal)
  applications: Application[];

  @OneToMany(() => MedicalRecord, (record) => record.animal)
  medical_records: MedicalRecord[];

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn()
  created_at: Date;

  @ApiProperty({ description: 'Fecha de última actualización' })
  @UpdateDateColumn()
  updated_at: Date;
} 