import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-jwt';
import { Request } from 'express';
import { JwtPayload } from '../types/jwt-payload.type.js';

// Extrai o refresh token do cookie httpOnly
function extractFromCookie(req: Request): string | null {
  return req.cookies?.refreshToken ?? null;
}

@Injectable()
export class RefreshTokenStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
  constructor(configService: ConfigService) {
    const secret = configService.get<string>('JWT_REFRESH_SECRET');
    if (!secret) throw new Error('JWT_REFRESH_SECRET nao definido');

    super({
      jwtFromRequest: extractFromCookie,
      secretOrKey: secret,
      passReqToCallback: true,
    } as const);
  }

  // Passa o refresh token junto para que o service possa validar contra o banco
  validate(req: Request, payload: JwtPayload) {
    const refreshToken = req.cookies?.refreshToken as string | undefined;
    return { id: payload.sub, email: payload.email, refreshToken };
  }
}
