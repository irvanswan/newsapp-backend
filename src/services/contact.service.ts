import { BadRequestException, Injectable } from '@nestjs/common';
import { RedisService } from '@/services/redis.service';
import { CreateContactDto } from '@/dto/contact.dto';

@Injectable()
export class ContactService {
  constructor(private readonly redisService: RedisService) {}

  async contactMe(ip: string, body: CreateContactDto) {
    const key = `client-${ip}`;

    const exists = await this.redisService.client.exists(key);

    if (exists) {
      throw new BadRequestException('You have already submitted a message');
    }

    await this.redisService.client.set(
      key,
      JSON.stringify({
        ...body,
        ip,
        createdAt: new Date().toISOString(),
      }),
      'EX',
      60 * 60, // ⏱ 1 hour (adjust as needed)
    );

    return { message: 'Contact submitted successfully' };
  }
}
