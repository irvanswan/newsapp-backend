export class ResponseHelper {
  static success<T>(
    data: T,
    message = 'Success',
    statusCode = 200
  ) {
    return {
      statusCode,
      success: true,
      message,
      data,
    };
  }

  static successCreate<T>(
    data: T,
    message = 'Resource created'
  ) {
    return {
      statusCode: 201,
      success: true,
      message,
      data,
    };
  }

  static clientError(
    message = 'Client error',
    errors: any = null,
    statusCode = 400
  ) {
    return {
      statusCode,
      success: false,
      message,
      errors,
    };
  }

  static serverError(
    message = 'Internal server error',
    errors: any = null
  ) {
    return {
      statusCode: 500,
      success: false,
      message,
      errors,
    };
  }
}
