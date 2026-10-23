import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ErrorMessages } from '../../common/validation/error-messages.js';
import { StatusEnum } from '../todo-status.enum.js';
import { TODO_CONSTRAINTS } from '../todo.constants.js';

export class CreateTodoDto {
  @IsNotEmpty({ message: ErrorMessages.required })
  @IsString({ message: ErrorMessages.isString })
  @MinLength(TODO_CONSTRAINTS.name.min, { message: ErrorMessages.minLength })
  @MaxLength(TODO_CONSTRAINTS.name.max, { message: ErrorMessages.maxLength })
  name: string;

  @IsNotEmpty({ message: ErrorMessages.required })
  @IsString({ message: ErrorMessages.isString })
  @MinLength(TODO_CONSTRAINTS.description.min, {
    message: ErrorMessages.minLength,
  })
  description: string;

  @IsOptional()
  @IsEnum(StatusEnum, { message: ErrorMessages.isEnum })
  status?: StatusEnum;

}
