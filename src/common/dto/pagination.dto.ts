import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { ErrorMessages } from '../validation/error-messages.js';

export class PaginationDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: ErrorMessages.isInt })
  @Min(1, { message: ErrorMessages.min })
  page: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: ErrorMessages.isInt })
  @Min(1, { message: ErrorMessages.min })
  @Max(100, { message: ErrorMessages.max })
  limit: number = 10;
}

export interface Paginated<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
