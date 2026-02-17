import { Global, Module } from '@nestjs/common';
import { ResponseHelper } from '@/helpers/response.helper';
import { LoggerHelper } from '@/helpers/logger.helper';
import { ValidatorHelper } from '@/helpers/validator.helper';
import { TransactionHelper } from '@/helpers/transaction.helper';
import { PasswordHelper } from '@/helpers/password.helper';

@Global()
@Module({
  providers: [
    ResponseHelper,
    LoggerHelper,
    ValidatorHelper,
    TransactionHelper,
    PasswordHelper,
  ],
  exports: [
    ResponseHelper,
    LoggerHelper,
    ValidatorHelper,
    TransactionHelper,
    PasswordHelper,
  ],
})
export class HelperModule {}
