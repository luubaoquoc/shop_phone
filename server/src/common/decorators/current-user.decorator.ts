import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { JwtPayload } from 'src/common/interfaces/jwt-payload.interface';

export const CurrentUser = createParamDecorator(
  (data: keyof JwtPayload, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<{ user: JwtPayload }>();
    // console.log('Request in CurrentUser decorator:', request);
    console.log('User in CurrentUser decorator:', request.user);

    console.log(data);

    const user = request.user;
    console.log('user', user);

    return data ? user?.[data] : user;
  },
);
