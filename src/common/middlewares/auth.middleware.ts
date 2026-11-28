import { HttpStatus, Injectable, NestMiddleware } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { NextFunction, Request, Response } from 'express';
// jsonwebtoken est un module CommonJS : en ESM on passe par l'export par défaut.
import jwt from 'jsonwebtoken';

/** Header dans lequel le client envoie son token JWT. */
export const AUTH_HEADER = 'auth-user';

declare global {
  namespace Express {
    interface Request {
      /** Injecté par AuthMiddleware à partir du token. */
      userId?: number;
    }
  }
}

/**
 * Simule un processus d'authentification :
 * - lit le token JWT du header `auth-user` ;
 * - le vérifie/décode et en extrait la propriété `userId` ;
 * - injecte `userId` dans la requête, sinon répond 401 au client.
 */
@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly configService: ConfigService) {}

  use(req: Request, res: Response, next: NextFunction): void {
    const token = req.get(AUTH_HEADER);
    const userId = token ? this.extractUserId(token) : undefined;

    if (userId === undefined) {
      res.status(HttpStatus.UNAUTHORIZED).json({
        statusCode: HttpStatus.UNAUTHORIZED,
        message: 'Vous ne pouvez pas accéder à cette ressource.',
      });
      return;
    }

    req.userId = userId;
    next();
  }

  /** Renvoie le userId du token, ou undefined si le token est invalide ou n'en contient pas. */
  private extractUserId(token: string): number | undefined {
    try {
      const payload = jwt.verify(
        token,
        this.configService.getOrThrow<string>('JWT_SECRET'),
      );
      const userId = typeof payload === 'object' ? Number(payload.userId) : NaN;
      return Number.isInteger(userId) && userId > 0 ? userId : undefined;
    } catch {
      return undefined;
    }
  }
}
