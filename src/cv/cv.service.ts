import { ForbiddenException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { GenericCrudService } from '../common/crud/generic-crud.service.js';
import { SkillService } from '../skill/skill.service.js';
import { Role } from '../user/enums/role.enum.js';
import { UserEntity } from '../user/user.entity.js';
import { CvEntity } from './cv.entity.js';
import { CreateCvDto } from './dto/create-cv.dto.js';
import { UpdateCvDto } from './dto/update-cv.dto.js';

/** Données de création d'un cv : le DTO + son propriétaire. */
export type CvCreation = CreateCvDto & { user: UserEntity };

@Injectable()
export class CvService extends GenericCrudService<
  CvEntity,
  CvCreation,
  UpdateCvDto
> {
  constructor(
    @InjectRepository(CvEntity) cvRepository: Repository<CvEntity>,
    private readonly skillService: SkillService,
  ) {
    super(cvRepository, 'Le cv');
  }

  /** Le user connecté devient le propriétaire du cv. */
  createFor(dto: CreateCvDto, user: UserEntity): Promise<CvEntity> {
    return this.create(Object.assign({}, dto, { user }));
  }

  /** Un admin récupère tous les cvs, un user uniquement les siens. */
  findAllFor(user: UserEntity): Promise<CvEntity[]> {
    if (this.isAdmin(user)) {
      return this.findAll();
    }
    return this.repository.find({ where: { user: { id: user.id } } });
  }

  async findOneFor(id: number, user: UserEntity): Promise<CvEntity> {
    const cv = await this.findOne(id);
    if (!this.isAdmin(user)) {
      this.checkOwner(cv, user);
    }
    return cv;
  }

  /** Seul le propriétaire peut modifier son cv. */
  async updateFor(
    id: number,
    dto: UpdateCvDto,
    user: UserEntity,
  ): Promise<CvEntity> {
    this.checkOwner(await this.findOne(id), user);
    return this.update(id, dto);
  }

  /** Seul le propriétaire peut supprimer son cv. */
  async removeFor(id: number, user: UserEntity): Promise<void> {
    this.checkOwner(await this.findOne(id), user);
    return this.remove(id);
  }

  /** Remplace skillIds par les entités Skill correspondantes (404 si inexistantes). */
  protected override async toEntityData({
    skillIds,
    ...data
  }: CvCreation | UpdateCvDto): Promise<DeepPartial<CvEntity>> {
    const cv: DeepPartial<CvEntity> = data;
    if (skillIds !== undefined) {
      cv.skills = await this.skillService.findByIds(skillIds);
    }
    return cv;
  }

  private isAdmin(user: UserEntity): boolean {
    return user.role === Role.ADMIN;
  }

  private checkOwner(cv: CvEntity, user: UserEntity): void {
    if (cv.user?.id !== user.id) {
      throw new ForbiddenException(
        `Le cv d'id ${cv.id} ne vous appartient pas.`,
      );
    }
  }
}
