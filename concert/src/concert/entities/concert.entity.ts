import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';

export enum ConcertStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  CANCELED = 'canceled',
  SOLD_OUT = 'sold_out',
}

@Entity('concerts')
export class Concert {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 200 })
  title!: string;

  @Column({ length: 150 })
  singer_name!: string;

  @Column({ type: 'text', nullable: true })
  description!: string;

  @Column({ length: 200 })
  venue_name!: string;

  @Column({ length: 300 })
  venue_address!: string;

  @Column({ length: 100 })
  city!: string;

  @Column({ type: 'date' })
  event_date!: string;

  @Column({ type: 'int', default: 0 })
  vip_capacity!: number;

  @Column({ type: 'int', default: 0 })
  normal_capacity!: number;

  @Column({ type: 'int', default: 0 })
  economy_capacity!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  vip_price!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  normal_price!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  economy_price!: number;

  @Column({
    type: 'enum',
    enum: ConcertStatus,
    default: ConcertStatus.DRAFT,
  })
  status!: ConcertStatus;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  @DeleteDateColumn()
  deleted_at?: Date;
}