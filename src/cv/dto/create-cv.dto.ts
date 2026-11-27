import { Type } from 'class-transformer';
import {
  ArrayUnique,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { ErrorMessages } from '../../common/validation/error-messages.js';

export class CreateCvDto {
  @IsNotEmpty({ message: ErrorMessages.required })
  @IsString({ message: ErrorMessages.isString })
  @MinLength(2, { message: ErrorMessages.length })
  @MaxLength(50, { message: ErrorMessages.length })
  name: string;

  @IsNotEmpty({ message: ErrorMessages.required })
  @IsString({ message: ErrorMessages.isString })
  @MinLength(2, { message: ErrorMessages.length })
  @MaxLength(50, { message: ErrorMessages.length })
  firstname: string;

  @IsNotEmpty({ message: ErrorMessages.required })
  @Type(() => Number)
  @IsInt({ message: ErrorMessages.isInt })
  @Min(16, { message: ErrorMessages.min })
  @Max(100, { message: ErrorMessages.max })
  age: number;

  @IsNotEmpty({ message: ErrorMessages.required })
  @Matches(/^\d{8}$/, { message: ErrorMessages.cin })
  cin: string;

  @IsNotEmpty({ message: ErrorMessages.required })
  @IsString({ message: ErrorMessages.isString })
  @MaxLength(100, { message: ErrorMessages.length })
  job: string;

  @IsOptional()
  @IsString({ message: ErrorMessages.isString })
  path?: string;

  /** Propriétaire du cv. */
  @IsNotEmpty({ message: ErrorMessages.required })
  @Type(() => Number)
  @IsInt({ message: ErrorMessages.isInt })
  userId: number;

  /** Identifiants des skills du cv. */
  @IsOptional()
  @IsArray({ message: ErrorMessages.isArray })
  @ArrayUnique({ message: ErrorMessages.arrayUnique })
  @Type(() => Number)
  @IsInt({ each: true, message: ErrorMessages.isInt })
  skillIds?: number[];
}
