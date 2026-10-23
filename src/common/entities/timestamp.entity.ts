import { CreateDateColumn, DeleteDateColumn, UpdateDateColumn } from 'typeorm';

/**
 * Colonnes d'audit réutilisables : toute entité qui en hérite
 * obtient createdAt / updatedAt / deletedAt gérés par TypeORM.
 */
export abstract class TimestampEntity {
  @CreateDateColumn({ update: false })
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date | null;
}
