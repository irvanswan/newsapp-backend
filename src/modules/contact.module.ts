import { Module } from '@nestjs/common';
import { ContactController } from '@/controllers/contact.controller';
import { ContactService } from '@/services/contact.service';
import { ClientProvider } from '@/providers/client.provider';
import { ContactProvider } from '@/providers/contact.provider';
import { RedisModule } from './redis.module';
import { RedisService } from '@/services/redis.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TbClient } from '@/entities/tb_client.entity';
import { TbContactMe } from '@/entities/tb_contact_me';

@Module({
  imports: [
    RedisModule,
    TypeOrmModule.forFeature([TbClient, TbContactMe]),

  ],  
  controllers: [ContactController],
  providers: [ContactService, ClientProvider, ContactProvider],
})
export class ContactModule {}
