import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare } from 'bcrypt';
import { UserEntity } from '../user/user.entity.js';
import { UserService } from '../user/user.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { JwtPayload } from './interfaces/jwt-payload.interface.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  register(dto: RegisterDto): Promise<UserEntity> {
    return this.userService.create(dto);
  }

  /** Vérifie les identifiants puis renvoie un JWT signé. */
  async login({
    identifier,
    password,
  }: LoginDto): Promise<{ access_token: string }> {
    const user =
      await this.userService.findByIdentifierWithPassword(identifier);
    if (!user || !(await compare(password, user.password))) {
      throw new UnauthorizedException('Identifiants incorrects.');
    }
    const payload: JwtPayload = {
      userId: user.id,
      username: user.username,
      role: user.role,
    };
    return { access_token: await this.jwtService.signAsync(payload) };
  }
}
