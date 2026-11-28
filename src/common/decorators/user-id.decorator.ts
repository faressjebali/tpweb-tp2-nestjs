import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';

/** Récupère le userId injecté dans la requête par AuthMiddleware. */
export const UserId = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): number | undefined =>
    ctx.switchToHttp().getRequest<Request>().userId,
);
