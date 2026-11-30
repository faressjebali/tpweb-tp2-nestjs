import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { TimestampEntity } from '../common/entities/timestamp.entity.js';
import { CvEntity } from '../cv/cv.entity.js';
import { Role } from './enums/role.enum.js';

@Entity('user')
export class UserEntity extends TimestampEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  /** Mot de passe haché (bcrypt), jamais renvoyé par les requêtes standard. */
  @Column({ select: false })
  password: string;

  @Column({ type: 'varchar', length: 20, default: Role.USER })
  role: Role;

  /** Un user possède plusieurs cvs. */
  @OneToMany(() => CvEntity, (cv) => cv.user)
  cvs: Relation<CvEntity>[];
}
