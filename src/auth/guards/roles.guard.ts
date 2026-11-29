import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { Role } from '../../user/enums/role.enum.js';
import { UserEntity } from '../../user/user.entity.js';
import { ROLES_KEY } from '../decorators/roles.decorator.js';

/**
 * N'autorise l'accès qu'aux users ayant l'un des rôles déclarés par @Roles()
 * (ex. : @Roles(Role.ADMIN) pour réserver une route aux admins).
 * Aucun rôle n'est codé en dur : un nouveau rôle s'utilise directement.
 * À placer après JwtAuthGuard, qui renseigne req.user.
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.getAllAndOverride<Role[] | undefined>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!roles?.length) {
      return true;
    }
    const user = context.switchToHttp().getRequest<Request>().user as
      UserEntity | undefined;
    return !!user && roles.includes(user.role);
  }
}
