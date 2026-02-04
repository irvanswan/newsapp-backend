import { Module } from "@nestjs/common";
import { TypeOrmModule } from '@nestjs/typeorm'
import { CustomSnakeNamingStrategy } from '@/strategies/snake-case.strategy'
import { ConfigModule, ConfigService } from "@nestjs/config";

@Module({
  imports: [
     TypeOrmModule.forRootAsync({
      imports: [ConfigModule], // 👈 IMPORTANT
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USER'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        autoLoadEntities: true,
        synchronize: config.get<string>('NODE_ENV')?.toLowerCase() === 'production' ? false : true,
        logging: true,
        namingStrategy: new CustomSnakeNamingStrategy(),
      }),
    }),
  ]
})

export class DbModule {}