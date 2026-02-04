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

  async checkIsExistKey(key: string): Promise<boolean> {
    const isExist = await this.redis.exists(key);
    return isExist === 1;
  }

  async setRedis(params: {
    key: string;
    data: any;
    exp?: number;
  }): Promise<void> {
    const { key, data, exp } = params;

    const value =
      typeof data === 'object' ? JSON.stringify(data) : String(data);

    if (exp) {
      await this.redis.set(key, value, 'EX', exp);
    } else {
      await this.redis.set(key, value);
    }
  }

  async getRedis(key: string) {
    return await this.redis.get(key);
  }
}
