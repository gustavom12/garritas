import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Animal } from './animal.entity';

export enum ApplicationType {
  ADOPTION = 'adoption',
  TRANSIT = 'transit',
}

export enum ApplicationStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  IN_PROCESS = 'in_process',
}

@Entity('applications')
export class Application {
  @ApiProperty({ description: 'ID único de la aplicación' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Tipo de aplicación', enum: ApplicationType })
  @Column({
    type: 'enum',
    enum: ApplicationType,
  })
  type: ApplicationType;

  @ApiProperty({ description: 'Estado de la aplicación', enum: ApplicationStatus })
  @Column({
    type: 'enum',
    enum: ApplicationStatus,
    default: ApplicationStatus.PENDING,
  })
  status: ApplicationStatus;

  @ApiProperty({ description: 'Nombre completo del aplicante' })
  @Column({ length: 100 })
  applicant_name: string;

  @ApiProperty({ description: 'Email del aplicante' })
  @Column({ length: 100 })
  applicant_email: string;

  @ApiProperty({ description: 'Teléfono del aplicante' })
  @Column({ length: 20 })
  applicant_phone: string;

  @ApiProperty({ description: 'Dirección del aplicante' })
  @Column({ type: 'text' })
  address: string;

  @ApiProperty({ description: 'Edad del aplicante' })
  @Column({ type: 'int' })
  age: number;

  @ApiProperty({ description: 'Experiencia previa con mascotas' })
  @Column({ type: 'text', nullable: true })
  previous_experience: string;

  @ApiProperty({ description: 'Razón para adoptar/transitar' })
  @Column({ type: 'text' })
  reason: string;

  @ApiProperty({ description: 'Tipo de vivienda' })
  @Column({ length: 100 })
  housing_type: string;

  @ApiProperty({ description: 'Si tiene patio' })
  @Column({ default: false })
  has_yard: boolean;

  @ApiProperty({ description: 'Otros animales en el hogar' })
  @Column({ type: 'text', nullable: true })
  other_pets: string;

  @ApiProperty({ description: 'Miembros de la familia' })
  @Column({ type: 'text', nullable: true })
  family_members: string;

  @ApiProperty({ description: 'Disponibilidad de tiempo' })
  @Column({ type: 'text', nullable: true })
  time_availability: string;

  @ApiProperty({ description: 'Comentarios adicionales' })
  @Column({ type: 'text', nullable: true })
  additional_comments: string;

  @ApiProperty({ description: 'ID del animal' })
  @Column()
  animal_id: string;

  @ManyToOne(() => Animal, (animal) => animal.applications)
  @JoinColumn({ name: 'animal_id' })
  animal: Animal;

  @ApiProperty({ description: 'Fecha de aplicación' })
  @CreateDateColumn()
  created_at: Date;

  @ApiProperty({ description: 'Fecha de última actualización' })
  @UpdateDateColumn()
  updated_at: Date;
} 