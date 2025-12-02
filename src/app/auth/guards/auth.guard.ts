import { ExecutionContext, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService, TokenExpiredError } from '@nestjs/jwt';
import { Request, Response } from 'express';

import { Config } from 'src/config/configuration';
import {
  accessTokenExtractor,
  refreshTokenExtractor,
} from '../utils/cookie-extractor';
import { hashInput } from '../utils/hashInput';
import { CanActivate } from '@nestjs/common';
import { JwtPayload } from '../types/jwt-payload';
import { TokenService } from '../token/services/token.service';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly tokenService: TokenService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService<Config>,
  ) {}

  async canActivate(context: ExecutionContext) {
    const request: Request = context.switchToHttp().getRequest();
    const response: Response = context.switchToHttp().getResponse();
    const accessToken = accessTokenExtractor(request);
    const refreshToken = refreshTokenExtractor(request);

    if (!accessToken || !refreshToken) return false;

    let token: JwtPayload;

    try {
      token = await this.jwtService.verifyAsync(accessToken, {
        secret: this.configService.get('jwtSecret'),
        ignoreExpiration: false,
      });
      request.user = {
        email: token.email,
        id: token.id,
      };
      return true;
    } catch (err) {
      if (!(err instanceof TokenExpiredError)) return false;
    }

    token = await this.jwtService.decode(accessToken);
    request.user = {
      email: token.email,
      id: token.id,
    };

    const hashedRefreshToken = hashInput(refreshToken);
    const exists =
      await this.tokenService.existsRefreshToken(hashedRefreshToken);

    if (!exists) return this.tokenService.removeTokensFromCookies(response);

    try {
      await this.jwtService.verifyAsync(refreshToken, {
        secret: this.configService.get('jwtSecret'),
        ignoreExpiration: false,
      });
    } catch {
      await this.tokenService.removeRefreshToken(
        request.user.id,
        hashedRefreshToken,
      );
      return this.tokenService.removeTokensFromCookies(response);
    }

    try {
      await this.tokenService.generateAccessToken(response, {
        email: request.user.email,
        id: request.user.id,
      });

      return true;
    } catch {
      this.tokenService.removeTokensFromCookies(response);
      return false;
    }
  }
}
