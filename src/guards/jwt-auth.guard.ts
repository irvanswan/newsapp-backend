import { Injectable, CanActivate, ExecutionContext, HttpStatus } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ResponseHelper } from '@/helpers/response.helper';
import { UserProvider } from '@/providers/user.provider';
import { AuthenticatedRequest } from '@/interfaces/user.interface';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userProvider: UserProvider,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = this.extractToken(request);

    if (!token) {
      ResponseHelper.clientError('missing_auth_token', null, HttpStatus.UNAUTHORIZED);
    }

    try {
      const payload = await this.jwtService.verifyAsync<{ sub: string }>(token);
      const user = await this.userProvider.findByUserId(payload.sub);

      if (!user) {
        ResponseHelper.clientError('user_not_found', null, HttpStatus.UNAUTHORIZED);
      }

      request.user = {
        id: user.id,
        userId: user.userId,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        isVerified: user.isVerified,
      };
    } catch (error) {
      ResponseHelper.clientError('invalid_token', error, HttpStatus.UNAUTHORIZED);
    }

    return true;
  }

  private extractToken(request: AuthenticatedRequest): string | null {
    const authHeader = request.headers['authorization'];
    if (!authHeader || Array.isArray(authHeader)) {
      return null;
    }

    const [type, token] = authHeader.split(' ');
    return type === 'Bearer' && token ? token : null;
  }
}
