import { Logger } from '@nestjs/common';

// Logger library helper for tracking code
export class LoggerHelper {
  private logger: Logger;

  constructor(context: string) {
    this.logger = new Logger(context);
  }

  info(message: string, data?: any) {
    this.logger.log(this.format(message, data));
  }

  warn(message: string, data?: any) {
    this.logger.warn(this.format(message, data));
  }

  error(message: string, data?: any, trace?: string) {
    this.logger.error(this.format(message, data), trace);
  }

  debug(message: string, data?: any) {
    this.logger.debug(this.format(message, data));
  }

  private format(message: string, data?: any): string {
    if (!data) return message;

    return `${message} | data=${JSON.stringify(data)}`;
  }
}
