import { BadRequestException, HttpStatus, Injectable } from '@nestjs/common';

import { Request, Response } from 'express';

import argon2Key from '../../utils/argon2Key';

import { encrypt } from '../../utils/encryption';
import { validatePassphrase } from '../../utils/validatePassphrase';
import { refreshTokenExtractor } from '../../utils/cookie-extractor';
import { hashInput } from '../../utils/hashInput';

import { LogInDto } from '../dto/login-dto';
import { UsersService } from '../../user/services/user.service';
import { TokenService } from '../../token/services/token.service';
import { RegisterDto } from '../dto/register-dto';
import { User } from '../../../database/schemas/user.schema';
import { JwtPayload } from '../../types/jwt-payload';
import { UserRole } from '../../user/types';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private readonly tokenService: TokenService,
  ) {}

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.usersService.findOne(email);
    if (!user) throw new Error('Invalid user.');

    const { password: encryptedPassword, st: salt } = user;

    await validatePassphrase(password, encryptedPassword, salt);

    return user;
  }

  async login(response: Response, user: LogInDto): Promise<HttpStatus> {
    const { email, password } = user;
    try {
      const validatedUser = await this.validateUser(email, password);
      if (!validatedUser)
        throw new BadRequestException('Invalid email or password');

      const tokenPayload = {
        email: validatedUser.email,
        id: validatedUser._id.toString(),
      };

      const { refreshToken } = await this.tokenService.generateTokenSets(
        response,
        tokenPayload,
      );

      await this.tokenService.saveRefreshToken(
        validatedUser._id.toString(),
        refreshToken,
      );
    } catch (e) {
      console.log('error in login:', e);
      throw new BadRequestException('Invalid email or password');
    }
    return HttpStatus.OK;
  }

  async register(user: RegisterDto): Promise<HttpStatus> {
    const { email, password, role } = user;

    const { password: passwordKey, salt } = await argon2Key(password);
    const encryptedPassphrase = encrypt(password, passwordKey);

    try {
      await this.usersService.createUser({
        email,
        password: encryptedPassphrase,
        st: salt,
        role: role || UserRole.OPERATOR,
      });

      return HttpStatus.OK;
    } catch {
      return HttpStatus.BAD_REQUEST;
    }
  }

  async me(user: JwtPayload) {
    return await this.usersService.findOneById(user.id);
  }

  async logout(request: Request, response: Response, user: JwtPayload) {
    const refreshToken = refreshTokenExtractor(request);

    if (refreshToken) {
      const hashedRefreshToken = hashInput(refreshToken);
      await this.tokenService.removeRefreshToken(user.id, hashedRefreshToken);
    }

    this.tokenService.removeTokensFromCookies(response);

    return HttpStatus.OK;
  }
}
