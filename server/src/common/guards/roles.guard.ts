import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { User } from 'src/modules/users/entities/user.entity';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private roles: string[]) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    // console.log('Request:', request);

    const user = request.user;
    // console.log('User:', user);
    if (!user) {
      return false;
    }

    return this.roles.includes(user.role);
  }
}
