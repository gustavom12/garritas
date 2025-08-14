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

export enum DonationStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

@Entity('donations')
export class Donation {
  @ApiProperty({ description: 'ID único de la donación' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Monto de la donación' })
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @ApiProperty({ description: 'Nombre del donante' })
  @Column({ length: 100 })
  donor_name: string;

  @ApiProperty({ description: 'Email del donante' })
  @Column({ length: 100, nullable: true })
  donor_email: string;

  @ApiProperty({ description: 'Teléfono del donante' })
  @Column({ length: 20, nullable: true })
  donor_phone: string;

  @ApiProperty({ description: 'Mensaje del donante' })
  @Column({ type: 'text', nullable: true })
  message: string;

  @ApiProperty({ description: 'Estado de la donación', enum: DonationStatus })
  @Column({
    type: 'enum',
    enum: DonationStatus,
    default: DonationStatus.PENDING,
  })
  status: DonationStatus;

  @ApiProperty({ description: 'ID de transacción del pago' })
  @Column({ nullable: true })
  transaction_id: string;

  @ApiProperty({ description: 'Método de pago utilizado' })
  @Column({ length: 50, nullable: true })
  payment_method: string;

  @ApiProperty({ description: 'ID del animal beneficiario' })
  @Column()
  animal_id: string;

  @ManyToOne(() => Animal, (animal) => animal.donations)
  @JoinColumn({ name: 'animal_id' })
  animal: Animal;

  @ApiProperty({ description: 'Fecha de la donación' })
  @CreateDateColumn()
  created_at: Date;
} 