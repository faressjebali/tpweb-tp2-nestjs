import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { TimestampEntity } from '../common/entities/timestamp.entity.js';
import { StatusEnum } from './todo-status.enum.js';

@Entity()
export class TodoEntity extends TimestampEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 10 })
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'enum', enum: StatusEnum, default: StatusEnum.EN_ATTENTE })
  status: StatusEnum;

  /** Identifiant du créateur, extrait du token par AuthMiddleware. */
  @Column()
  userId: number;
}
