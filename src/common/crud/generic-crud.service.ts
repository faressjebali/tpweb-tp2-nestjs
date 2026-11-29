import { ConflictException, NotFoundException } from '@nestjs/common';
import {
  DeepPartial,
  FindOptionsWhere,
  ObjectLiteral,
  QueryFailedError,
  Repository,
} from 'typeorm';
import { notFoundMessage } from '../validation/error-messages.js';

export interface EntityWithId extends ObjectLiteral {
  id: number;
}

/**
 * CRUD générique réutilisé par les services Cv, Skill et User.
 *
 * Un service concret hérite de cette classe en lui passant son Repository.
 * S'il doit transformer ses DTO avant l'écriture (ex. : résoudre des relations),
 * il redéfinit uniquement `toEntityData` (patron « Template Method »).
 */
export abstract class GenericCrudService<
  T extends EntityWithId,
  CreateDto = DeepPartial<T>,
  UpdateDto = Partial<CreateDto>,
> {
  protected constructor(
    protected readonly repository: Repository<T>,
    /** Nom de la ressource utilisé dans les messages d'erreur. */
    private readonly resourceName: string,
  ) {}

  findAll(): Promise<T[]> {
    return this.repository.find();
  }

  async findOne(id: number): Promise<T> {
    const entity = await this.repository.findOneBy({
      id,
    } as FindOptionsWhere<T>);
    if (!entity) {
      throw new NotFoundException(notFoundMessage(this.resourceName, id));
    }
    return entity;
  }

  async create(dto: CreateDto): Promise<T> {
    const data = await this.toEntityData(dto);
    const { id } = await this.save(this.repository.create(data));
    // Relecture pour renvoyer l'entité complète (relations eager incluses).
    return this.findOne(id);
  }

  async update(id: number, dto: UpdateDto): Promise<T> {
    const data = await this.toEntityData(dto);
    const entity = await this.repository.preload(
      Object.assign({}, data, { id }),
    );
    if (!entity) {
      throw new NotFoundException(notFoundMessage(this.resourceName, id));
    }
    await this.save(entity);
    return this.findOne(id);
  }

  /** Suppression « soft » : l'enregistrement garde une date deletedAt. */
  async remove(id: number): Promise<void> {
    await this.repository.softRemove(await this.findOne(id));
  }

  /** Une valeur déjà utilisée sur une colonne unique donne un 409 au lieu d'un 500. */
  private async save(entity: T): Promise<T> {
    try {
      return await this.repository.save(entity);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === 'ER_DUP_ENTRY'
      ) {
        throw new ConflictException(
          `${this.resourceName} existe déjà avec cette valeur.`,
        );
      }
      throw error;
    }
  }

  /** Transforme un DTO en données d'entité. Par défaut : aucune transformation. */
  protected toEntityData(dto: CreateDto | UpdateDto): Promise<DeepPartial<T>> {
    return Promise.resolve(dto as DeepPartial<T>);
  }
}
