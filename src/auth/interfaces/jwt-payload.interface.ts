import { Role } from '../../user/enums/role.enum.js';

/** Contenu (payload) du token JWT renvoyé au login. */
export interface JwtPayload {
  userId: number;
  username: string;
  role: Role;
}
