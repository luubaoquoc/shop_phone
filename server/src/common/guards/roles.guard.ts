import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { RequestWithUser } from 'src/common/interfaces/request-with-user.interface';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private roles: string[]) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    // console.log('Request:', request);

    const user = request.user;
    // console.log('User:', user);
    if (!user) {
      return false;
    }

    return this.roles.includes(user.role);
  }
}
