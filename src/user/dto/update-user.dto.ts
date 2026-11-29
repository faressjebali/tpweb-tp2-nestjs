import { PartialType } from '@nestjs/mapped-types';
import { IsEnum, IsOptional } from 'class-validator';
import { ErrorMessages } from '../../common/validation/error-messages.js';
import { Role } from '../enums/role.enum.js';
import { CreateUserDto } from './create-user.dto.js';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  /** Seul un admin accède au CRUD des users : il peut changer le rôle. */
  @IsOptional()
  @IsEnum(Role, { message: ErrorMessages.isEnum })
  role?: Role;
}
