import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/** Refuse (401) toute requête sans JWT valide. */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
