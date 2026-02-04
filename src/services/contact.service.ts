import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { RedisService } from '@/services/redis.service';
import { CreateContactDto } from '@/dto/contact.dto';
import { ResponseHelper } from '@/helpers/response.helper';
import { LoggerHelper } from '@/helpers/logger.helper';
import { error } from 'console';
import { ClientProvider } from '@/providers/client.provider';
import { ContactProvider } from '@/providers/contact.provider';
import { DataSource, EntityManager } from 'typeorm';

@Injectable()
export class ContactService {
  constructor(
    private readonly redisService: RedisService,
    private readonly clientProvider: ClientProvider,
    private readonly contactProvider: ContactProvider,
    private readonly dataSource: DataSource,
  ) {}
  // variables
  private readonly logger = new LoggerHelper(ContactService.name);

  private async registerClient(
    body: CreateContactDto,
    manager: EntityManager,
  ): Promise<any> {
    const dataClient = await this.clientProvider.findByEmail(body.email);
    let clientId: number | undefined = dataClient?.id;
    if (!clientId) {
      // create new client
      clientId = await this.clientProvider.create(
        {
          ...body,
          isVerified: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        manager,
      );
    }
    this.logger.info('clientId', {
      clientId,
      ...body,
    });
    // create new contact
    const contactId = await this.contactProvider.create(
      {
        client_id: clientId,
        message: body?.message,
      },
      manager,
    );

    if (!contactId) {
      // 🚨 TRIGGER ROLLBACK
      throw new Error('Failed to create contact');
    }

    return true;
  }

  async updateContactMe(ip: string, body: CreateContactDto) {
    const key = `client-${ip}`;
    try {
      const exists = await this.redisService.checkIsExistKey(key);
      if (exists) {
        await this.redisService.setRedis({
          key,
          data: {
            ...body,
            ip,
            createdAt: new Date().toISOString(),
          },
          exp: 60 * 60,
        });
        return ResponseHelper.successCreate({
          ...body,
          ip,
          createdAt: new Date().toISOString(),
        });
      }
      return ResponseHelper.clientError('account-not-found', error);
    } catch (error) {
      this.logger.error('error-', error);
      return ResponseHelper.serverError('error-contact-me', error);
    }
  }

  async contactMe(ip: string, body: CreateContactDto) {
    const key = `client-${ip}`;
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1️⃣ Rate limit check
      const exists = await this.redisService.checkIsExistKey(key);
      if (exists) {
        throw new BadRequestException('You have already submitted a message');
      }

      // 2️⃣ DB operations (TRANSACTIONAL)
      await this.registerClient(body, queryRunner.manager);

      // 3️⃣ Commit DB
      await queryRunner.commitTransaction();

      // 4️⃣ Redis AFTER DB success
      await this.redisService.setRedis({
        key,
        data: {
          ...body,
          ip,
          createdAt: new Date().toISOString(),
        },
        exp: 60 * 60,
      });

      return ResponseHelper.successCreate({
        message: 'Contact submitted successfully',
      });
    } catch (error) {
      await queryRunner.rollbackTransaction();

      this.logger.error('contact-me-error', error);

      throw new InternalServerErrorException(ResponseHelper.serverError('error-contact-me'));
    } finally {
      await queryRunner.release();
    }
  }

  async getMySubmition(ip: string) {
    const key = `client-${ip}`;

    try {
      const dataStored = await this.redisService.getRedis(key);

      if (!dataStored) {
        this.logger.info('not-found', null);
        return ResponseHelper.clientError('data-not-found', null, 400);
      }

      const data = JSON.parse(dataStored);

      if (!data?.email)
        return ResponseHelper.serverError('no-data-redis-avaiable', data);

      const dataCustomer = await this.clientProvider.findByEmail(data?.email);

      if (!dataCustomer)
        return ResponseHelper.serverError('no-valid-redis', data);

      const dataMessage = await this.contactProvider.findByClientId(
        dataCustomer.id,
      );
      if (!dataMessage)
        return ResponseHelper.serverError('no-valid-redis', data);

      return ResponseHelper.success(
        {
          ...dataCustomer,
          message: dataMessage.message,
        },
        'success-get-data-submited',
        200,
      );
    } catch (error) {
      this.logger.error('error-get-my-submition', error);
      return ResponseHelper.serverError('server-error', error);
    }
  }
}
