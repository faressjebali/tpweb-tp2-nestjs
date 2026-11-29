import { IsNotEmpty, IsString } from 'class-validator';
import { ErrorMessages } from '../../common/validation/error-messages.js';

export class LoginDto {
  /** username ou email. */
  @IsNotEmpty({ message: ErrorMessages.required })
  @IsString({ message: ErrorMessages.isString })
  identifier: string;

  @IsNotEmpty({ message: ErrorMessages.required })
  @IsString({ message: ErrorMessages.isString })
  password: string;
}
