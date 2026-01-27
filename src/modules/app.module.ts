import { Module } from '@nestjs/common';
import { AppController } from '@/controllers/app.controller';
import { AppService } from '@/services/app.service';
import { RedisModule } from '@/modules/redis.module';
import { ConfigModule } from '@nestjs/config';
import { ContactModule } from '@/modules/contact.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), 
    RedisModule,
    ContactModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
