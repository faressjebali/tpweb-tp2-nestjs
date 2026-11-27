import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ErrorMessages } from '../../common/validation/error-messages.js';

export class CreateUserDto {
  @IsNotEmpty({ message: ErrorMessages.required })
  @IsString({ message: ErrorMessages.isString })
  @MinLength(3, { message: ErrorMessages.length })
  @MaxLength(50, { message: ErrorMessages.length })
  username: string;

  @IsNotEmpty({ message: ErrorMessages.required })
  @IsEmail({}, { message: ErrorMessages.isEmail })
  email: string;

  @IsNotEmpty({ message: ErrorMessages.required })
  @IsString({ message: ErrorMessages.isString })
  @MinLength(6, { message: ErrorMessages.length })
  password: string;
}
