import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { genSalt, hash } from 'bcrypt';
import { DeepPartial, Repository } from 'typeorm';
import { GenericCrudService } from '../common/crud/generic-crud.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UserEntity } from './user.entity.js';

@Injectable()
export class UserService extends GenericCrudService<
  UserEntity,
  CreateUserDto,
  UpdateUserDto
> {
  constructor(
    @InjectRepository(UserEntity) userRepository: Repository<UserEntity>,
  ) {
    super(userRepository, "L'utilisateur");
  }

  override async create(dto: CreateUserDto): Promise<UserEntity> {
    const exists = await this.repository.existsBy([
      { username: dto.username },
      { email: dto.email },
    ]);
    if (exists) {
      throw new ConflictException('Ce username ou cet email est déjà utilisé.');
    }
    return super.create(dto);
  }

  /** Recherche par username OU email, mot de passe inclus (utilisé pour le login). */
  findByIdentifierWithPassword(identifier: string): Promise<UserEntity | null> {
    return this.repository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.username = :identifier OR user.email = :identifier', {
        identifier,
      })
      .getOne();
  }

  /** Le mot de passe est toujours haché avant d'être enregistré. */
  protected override async toEntityData(
    dto: CreateUserDto | UpdateUserDto,
  ): Promise<DeepPartial<UserEntity>> {
    if (!dto.password) {
      return dto;
    }
    const salt = await genSalt();
    return Object.assign({}, dto, { password: await hash(dto.password, salt) });
  }
}
