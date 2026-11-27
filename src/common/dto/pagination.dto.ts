import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { ObjectLiteral, SelectQueryBuilder } from 'typeorm';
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

/**
 * Pagination générique : s'applique à n'importe quel QueryBuilder
 * (skip = offset, take = limit) et renvoie la page demandée + le total.
 */
export async function paginate<T extends ObjectLiteral>(
  queryBuilder: SelectQueryBuilder<T>,
  { page, limit }: PaginationDto,
): Promise<Paginated<T>> {
  const [data, total] = await queryBuilder
    .skip((page - 1) * limit)
    .take(limit)
    .getManyAndCount();
  return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
}
