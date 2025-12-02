import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';

export const User = createParamDecorator(
  (data: unknown, context: ExecutionContext): any => {
    const ctx = context.switchToHttp();
    const request: Request = ctx.getRequest();
    return request.user;
  },
);
