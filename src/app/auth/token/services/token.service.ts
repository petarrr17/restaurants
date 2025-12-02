import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Response } from 'express';
import type { Config } from '../../../../config/configuration';
import { TokenRepository } from '../../../database/repositories/token.repository';
import { hashInput } from '../../utils/hashInput';
import { Types } from 'mongoose';
import { JwtPayload } from '../../types/jwt-payload';

@Injectable()
export class TokenService {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService<Config>,
    private tokenRepository: TokenRepository,
  ) {}

  async generateTokenSets(response: Response, payload: JwtPayload) {
    const accessToken = await this.generateAccessToken(response, payload);
    const refreshToken = await this.generateRefreshToken(response, payload);

    return { accessToken, refreshToken };
  }

  async saveRefreshToken(id: string, refreshToken: string) {
    await this.tokenRepository.create({
      refreshToken: hashInput(refreshToken),
      userId: new Types.ObjectId(id),
      createdAt: new Date(),
    });
  }

  async removeRefreshToken(id: string, refreshToken: string) {
    await this.tokenRepository.deleteByProperty({
      refreshToken,
      userId: new Types.ObjectId(id),
    });
  }

  async updateRefreshToken(id: string, refreshToken: string) {
    await this.tokenRepository.create({
      refreshToken: hashInput(refreshToken),
      userId: new Types.ObjectId(id),
      createdAt: new Date(),
    });
  }

  async generateAccessToken(response: Response, payload: JwtPayload) {
    const accessToken = await this.jwtService.signAsync(payload, {
      expiresIn: this.configService.get('accessExpiration'),
    });

    response.cookie('access-token', accessToken, {
      httpOnly: true,
      secure: true,
    });

    return accessToken;
  }

  async generateRefreshToken(response: Response, payload: JwtPayload) {
    const refreshToken = await this.jwtService.signAsync(payload, {
      expiresIn: this.configService.get('refreshExpiration'),
    });

    response.cookie('refresh-token', refreshToken, {
      httpOnly: true,
      secure: true,
    });

    return refreshToken;
  }

  async existsRefreshToken(refreshToken: string) {
    const exists = await this.tokenRepository.findByRefreshToken(refreshToken);

    return !!exists;
  }

  removeTokensFromCookies(response: Response) {
    response.cookie('access-token', '', {
      maxAge: 0,
    });
    response.cookie('refresh-token', '', {
      maxAge: 0,
    });
    return false;
  }
}
