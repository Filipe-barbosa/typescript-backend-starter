import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('calculations')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('decimal', { precision: 10, scale: 2 })
  inputNumber: number;

  @Column('decimal', { precision: 10, scale: 2 })
  result: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
