import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { GenericCrudService } from '../common/crud/generic-crud.service.js';
import { SkillService } from '../skill/skill.service.js';
import { UserService } from '../user/user.service.js';
import { CvEntity } from './cv.entity.js';
import { CreateCvDto } from './dto/create-cv.dto.js';
import { UpdateCvDto } from './dto/update-cv.dto.js';

@Injectable()
export class CvService extends GenericCrudService<
  CvEntity,
  CreateCvDto,
  UpdateCvDto
> {
  constructor(
    @InjectRepository(CvEntity) cvRepository: Repository<CvEntity>,
    private readonly userService: UserService,
    private readonly skillService: SkillService,
  ) {
    super(cvRepository, 'Le cv');
  }

  /** Remplace userId / skillIds par les entités correspondantes (404 si inexistantes). */
  protected override async toEntityData({
    userId,
    skillIds,
    ...data
  }: CreateCvDto | UpdateCvDto): Promise<DeepPartial<CvEntity>> {
    const cv: DeepPartial<CvEntity> = data;
    if (userId !== undefined) {
      cv.user = await this.userService.findOne(userId);
    }
    if (skillIds !== undefined) {
      cv.skills = await this.skillService.findByIds(skillIds);
    }
    return cv;
  }
}
