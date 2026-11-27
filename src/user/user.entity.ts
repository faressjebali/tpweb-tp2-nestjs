import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { TimestampEntity } from '../common/entities/timestamp.entity.js';
import { CvEntity } from '../cv/cv.entity.js';

@Entity('user')
export class UserEntity extends TimestampEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  username: string;

  @Column()
  email: string;

  /** Jamais renvoyé par les requêtes standard. */
  @Column({ select: false })
  password: string;

  /** Un user possède plusieurs cvs. */
  @OneToMany(() => CvEntity, (cv) => cv.user)
  cvs: Relation<CvEntity>[];
}
