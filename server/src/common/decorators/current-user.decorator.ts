import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    console.log('Request in CurrentUser decorator:', request);
    console.log('User in CurrentUser decorator:', request.user);

    return request.user;
  },
);
