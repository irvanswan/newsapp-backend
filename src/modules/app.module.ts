import { Module } from '@nestjs/common';
import { AppController } from '@/controllers/app.controller';
import { AppService } from '@/services/app.service';
import { RedisModule } from '@/modules/redis.module';
import { ConfigModule } from '@nestjs/config';
import { HelperModule } from '@/modules/helper.module';
import { DbModule } from './database.module';
import { UserModule } from './user.module';

@Module({
  imports: [
    ConfigModule.forRoot({ 
      isGlobal: true,
       envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
    }),
    DbModule,
    HelperModule,
    RedisModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
   constructor() {
    console.log('DB_HOST:', process.env.DB_USER);
  }
}
