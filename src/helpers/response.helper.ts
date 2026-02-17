// 
import { HttpException, HttpStatus } from '@nestjs/common';
export interface HttpResponse<T = unknown> {
  statusCode: number;
  message: string;
  data?: T;
}
export class ResponseHelper {
  static success<T>(data: T, message = 'Success', statusCode = HttpStatus.OK) {
    return {
      statusCode,
      success: true,
      message,
      data,
    };
  }

  static successCreate<T>(data: T, message = 'Resource created') {
    return {
      statusCode: HttpStatus.CREATED,
      success: true,
      message,
      data,
    };
  }

  static clientError(
    message = 'Client error',
    errors: any = null,
    statusCode = HttpStatus.BAD_REQUEST,
  ): never {
    const responseBody = {
      statusCode,
      success: false,
      message,
      errors,
    };

    throw new HttpException(responseBody, statusCode);
  }

  static serverError(
    message = 'Internal server error',
    errors: any = null,
    statusCode = HttpStatus.INTERNAL_SERVER_ERROR,
  ): never {
    const responseBody = {
      statusCode,
      success: false,
      message,
      errors,
    };

    throw new HttpException(responseBody, statusCode);
  }
}
