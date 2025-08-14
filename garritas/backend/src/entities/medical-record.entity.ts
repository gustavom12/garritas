import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Animal } from './animal.entity';

export enum RecordType {
  VACCINATION = 'vaccination',
  SURGERY = 'surgery',
  CHECKUP = 'checkup',
  TREATMENT = 'treatment',
  EMERGENCY = 'emergency',
}

@Entity('medical_records')
export class MedicalRecord {
  @ApiProperty({ description: 'ID único del registro médico' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Tipo de registro médico', enum: RecordType })
  @Column({
    type: 'enum',
    enum: RecordType,
  })
  type: RecordType;

  @ApiProperty({ description: 'Fecha del procedimiento/consulta' })
  @Column({ type: 'date' })
  date: Date;

  @ApiProperty({ description: 'Nombre del veterinario' })
  @Column({ length: 100 })
  veterinarian: string;

  @ApiProperty({ description: 'Clínica veterinaria' })
  @Column({ length: 200, nullable: true })
  clinic: string;

  @ApiProperty({ description: 'Descripción del procedimiento/consulta' })
  @Column({ type: 'text' })
  description: string;

  @ApiProperty({ description: 'Diagnóstico' })
  @Column({ type: 'text', nullable: true })
  diagnosis: string;

  @ApiProperty({ description: 'Tratamiento prescrito' })
  @Column({ type: 'text', nullable: true })
  treatment: string;

  @ApiProperty({ description: 'Medicamentos recetados' })
  @Column({ type: 'text', nullable: true })
  medications: string;

  @ApiProperty({ description: 'Costo del procedimiento' })
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  cost: number;

  @ApiProperty({ description: 'Notas adicionales' })
  @Column({ type: 'text', nullable: true })
  notes: string;

  @ApiProperty({ description: 'Próxima cita recomendada' })
  @Column({ type: 'date', nullable: true })
  next_appointment: Date;

  @ApiProperty({ description: 'URLs de documentos/imágenes' })
  @Column({ type: 'json', nullable: true })
  documents: string[];

  @ApiProperty({ description: 'ID del animal' })
  @Column()
  animal_id: string;

  @ManyToOne(() => Animal, (animal) => animal.medical_records)
  @JoinColumn({ name: 'animal_id' })
  animal: Animal;

  @ApiProperty({ description: 'Fecha de creación del registro' })
  @CreateDateColumn()
  created_at: Date;
} 