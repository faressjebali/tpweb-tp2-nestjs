import { IsEnum, IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto.js';
import { ErrorMessages } from '../../common/validation/error-messages.js';
import { StatusEnum } from '../todo-status.enum.js';

export class SearchTodoDto extends PaginationDto {
  /** Chaîne recherchée dans le name OU la description. */
  @IsOptional()
  @IsString({ message: ErrorMessages.isString })
  search?: string;

  @IsOptional()
  @IsEnum(StatusEnum, { message: ErrorMessages.isEnum })
  status?: StatusEnum;
}
