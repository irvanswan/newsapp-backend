import {
  Inject,
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy, OnModuleInit {
  constructor(@Inject('REDIS_CLIENT') private readonly redis: Redis) {}
  private logger = new Logger('redis-service');

  get client(): Redis {
    return this.redis;
  }

  async onModuleDestroy() {
    await this.redis.quit();
  }

  onModuleInit() {
    this.logger.log('redis-connected');
  }
}
