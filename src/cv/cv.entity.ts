import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { TimestampEntity } from '../common/entities/timestamp.entity.js';
import { SkillEntity } from '../skill/skill.entity.js';
import { UserEntity } from '../user/user.entity.js';

@Entity('cv')
export class CvEntity extends TimestampEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  name: string;

  @Column({ length: 50 })
  firstname: string;

  @Column({ type: 'smallint', unsigned: true })
  age: number;

  @Column({ length: 8 })
  cin: string;

  @Column({ length: 100 })
  job: string;

  /** Chemin de l'image (photo) associée au cv. */
  @Column({ nullable: true })
  path: string;

  /** Plusieurs cvs appartiennent à un user (clé étrangère userId dans cv). */
  @ManyToOne(() => UserEntity, (user) => user.cvs, {
    eager: true,
    onDelete: 'CASCADE',
  })
  user: Relation<UserEntity>;

  /** Un cv a plusieurs skills et un skill appartient à plusieurs cvs. */
  @ManyToMany(() => SkillEntity, (skill) => skill.cvs, { eager: true })
  @JoinTable({
    name: 'cv_skill',
    joinColumn: { name: 'cvId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'skillId', referencedColumnName: 'id' },
  })
  skills: Relation<SkillEntity>[];
}
