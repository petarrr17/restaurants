import {
  Controller,
  Post,
  Body,
  Res,
  UsePipes,
  ValidationPipe,
  Get,
  UseGuards,
  Req,
  UseFilters,
} from '@nestjs/common';

import type { Request, Response } from 'express';

import { AuthService } from '../services/auth.service';
import { LogInDto } from '../dto/login-dto';
import { ValidateRegister } from '../../pipes/validate-register.pipe';
import { RegisterDto } from '../dto/register-dto';
import { User } from '../../decorators/user.decorator';
import { JwtAuthGuard } from '../../guards/auth.guard';
import { RolesGuard } from '../../guards/roles.guard';
import { Roles } from '../../decorators/roles.decorator';
import { type JwtPayload } from '../../types/jwt-payload';
import { HttpExceptionFilter } from '../../filters/exception.filter';
import { UserRole } from '../../user/types';

@Controller('auth')
@UseFilters(new HttpExceptionFilter())
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(
    @Body() body: LogInDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    return await this.authService.login(response, body);
  }

  @Post('register')
  @UsePipes(new ValidationPipe(), ValidateRegister)
  async register(@Body() body: RegisterDto) {
    return await this.authService.register(body);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async me(@User() user: JwtPayload) {
    return await this.authService.me(user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('logout')
  async logout(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
    @User() user: JwtPayload,
  ) {
    return await this.authService.logout(request, response, user);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.OPERATOR)
  @Get('operator-free')
  operatorFree(@User() user: JwtPayload) {
    return {
      message: 'This is an operator-free endpoint',
      user: user,
      timestamp: new Date().toISOString(),
    };
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('admin-only')
  adminOnly(@User() user: JwtPayload) {
    return {
      message: 'This is an admin-only endpoint',
      user: user,
      timestamp: new Date().toISOString(),
    };
  }
}
