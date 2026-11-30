import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserEntity } from '../../user/user.entity.js';
import { UserService } from '../../user/user.service.js';
import { JwtPayload } from '../interfaces/jwt-payload.interface.js';

/**
 * Indique à Passport comment récupérer (header Authorization: Bearer <token>)
 * et vérifier le token. Ce que renvoie `validate` est injecté dans `req.user`.
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    configService: ConfigService,
    private readonly userService: UserService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
    });
  }

  async validate({ userId }: JwtPayload): Promise<UserEntity> {
    try {
      return await this.userService.findOne(userId);
    } catch {
      // Le user du token n'existe plus.
      throw new UnauthorizedException();
    }
  }
}
