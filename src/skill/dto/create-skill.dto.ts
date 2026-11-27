import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';
import { ErrorMessages } from '../../common/validation/error-messages.js';

export class CreateSkillDto {
  @IsNotEmpty({ message: ErrorMessages.required })
  @IsString({ message: ErrorMessages.isString })
  @MinLength(2, { message: ErrorMessages.length })
  @MaxLength(50, { message: ErrorMessages.length })
  designation: string;
}
