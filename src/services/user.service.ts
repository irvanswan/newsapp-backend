import { LoginUserDto, RegisterNewUserDto } from '@/dto/user.dto';
import { LoggerHelper } from '@/helpers/logger.helper';
import { UserProvider } from '@/providers/user.provider';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { HttpResponse, ResponseHelper } from '@/helpers/response.helper';
import { TransactionHelper } from '@/helpers/transaction.helper';
import { PasswordHelper } from '@/helpers/password.helper';
import { JwtService } from '@nestjs/jwt';
import { UserI } from '@/interfaces/user.interface';

@Injectable()
export class UserService {
  constructor(
    private readonly userProvider: UserProvider,
    private readonly transactionHelper: TransactionHelper,
    private readonly jwtService: JwtService,
  ) {}
  private readonly logger = new LoggerHelper(UserService.name);

  
  async registerUser(data: RegisterNewUserDto): Promise<HttpResponse> {
    try {
      const manager = await this.transactionHelper.start();
      const { confirmPassword, password, ...rest } = data;
      const hashedPassword = await PasswordHelper.hashPassword(password);

      await this.userProvider.createReturnId({
        data: {
          ...rest,
          password: hashedPassword,
        },
        manager,
      });
      await this.transactionHelper.commit();
      return ResponseHelper.successCreate(null, 'user_successfully_register');
    } catch (error) {
      await this.transactionHelper.rollback();
      this.logger.error('failed_register_user', error);
      throw ResponseHelper.serverError('failed_register_user');
    }
  }

  async loginUser(data: LoginUserDto): Promise<HttpResponse> {
    try {
      const user = await this.userProvider.findByEmail(data.email);
      if (!user) {
        ResponseHelper.clientError('user_not_found');
      }

      const isValidPassword = await PasswordHelper.verifyPassword(
        user.password,
        data.password,
      );

      if (!isValidPassword) {
        ResponseHelper.clientError('invalid_credentials');
      }

      const safeUserData = {
        userId: user.userId,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        isVerified: user.isVerified,
      };

      const payload = {
        sub: user.userId,
        email: user.email,
      };

      const token = await this.jwtService.signAsync(payload);

      return ResponseHelper.success(
        {
          token,
        },
        'user_login_success',
      );
    } catch (error) {
      this.logger.error('failed_login_user', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw ResponseHelper.serverError('failed_login_user');
    }
  }

  async getUser(authenticatedUser: UserI): Promise<HttpResponse> {
    try {
      const user = await this.userProvider.findByUserId(
        authenticatedUser.userId,
      );

      if (!user) {
        ResponseHelper.clientError('user_not_found', null, HttpStatus.NOT_FOUND);
      }

      const safeUserData = {
        userId: user.userId,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        isVerified: user.isVerified,
      };

      return ResponseHelper.success(safeUserData, 'user_detail_success');
    } catch (error) {
      this.logger.error('failed_get_user', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw ResponseHelper.serverError('failed_get_user');
    }
  }
}
