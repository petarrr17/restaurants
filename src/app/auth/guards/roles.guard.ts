import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { UsersService } from '../user/services/user.service';
import { ROLES_KEY } from '../constants';
import { UserRole } from '../user/types';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private userService: UsersService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles) {
      return true;
    }

    const request: Request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user || !user.id) {
      return false;
    }

    const fullUser = await this.userService.findOneById(user.id);

    if (!fullUser || !fullUser.role) {
      return false;
    }

    if (fullUser.role === UserRole.ADMIN) {
      return true;
    }

    return requiredRoles.includes(fullUser.role);
  }
}
