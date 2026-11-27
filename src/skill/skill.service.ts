import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { GenericCrudService } from '../common/crud/generic-crud.service.js';
import { notFoundMessage } from '../common/validation/error-messages.js';
import { CreateSkillDto } from './dto/create-skill.dto.js';
import { UpdateSkillDto } from './dto/update-skill.dto.js';
import { SkillEntity } from './skill.entity.js';

const SKILL = 'La compétence';

@Injectable()
export class SkillService extends GenericCrudService<
  SkillEntity,
  CreateSkillDto,
  UpdateSkillDto
> {
  constructor(
    @InjectRepository(SkillEntity) skillRepository: Repository<SkillEntity>,
  ) {
    super(skillRepository, SKILL);
  }

  /** Récupère plusieurs skills ; 404 si l'un des ids n'existe pas. */
  async findByIds(ids: number[]): Promise<SkillEntity[]> {
    if (!ids.length) {
      return [];
    }
    const skills = await this.repository.findBy({ id: In(ids) });
    const missing = ids.filter(
      (id) => !skills.some((skill) => skill.id === id),
    );
    if (missing.length) {
      throw new NotFoundException(notFoundMessage(SKILL, missing.join(', ')));
    }
    return skills;
  }
}
