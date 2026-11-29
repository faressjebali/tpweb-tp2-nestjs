import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';
import { UserEntity } from '../../user/user.entity.js';

/** Récupère le user connecté, injecté dans la requête par la JwtStrategy. */
export const User = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): UserEntity =>
    ctx.switchToHttp().getRequest<Request>().user as UserEntity,
);
