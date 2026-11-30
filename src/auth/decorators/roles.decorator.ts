import { SetMetadata } from '@nestjs/common';
import { Role } from '../../user/enums/role.enum.js';

export const ROLES_KEY = 'roles';

/** Rôles autorisés sur une route ou sur tout un contrôleur. */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
