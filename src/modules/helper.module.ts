import { Global, Module } from '@nestjs/common';
import { ResponseHelper } from '@/helpers/response.helper';
import { LoggerHelper } from '@/helpers/logger.helper';

@Global()
@Module({
  providers: [ResponseHelper, LoggerHelper],
  exports: [ResponseHelper, LoggerHelper],
})
export class HelperModule {}
