import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { TimestampEntity } from '../common/entities/timestamp.entity.js';
import { CvEntity } from '../cv/cv.entity.js';

@Entity('skill')
export class SkillEntity extends TimestampEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true })
  designation: string;

  /** Côté inverse de la relation ManyToMany (la table de jointure est côté Cv). */
  @ManyToMany(() => CvEntity, (cv) => cv.skills)
  cvs: Relation<CvEntity>[];
}
