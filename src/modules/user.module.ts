import { TbUser } from "@/entities/tb_user.entity";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserController } from "@/controllers/user.controller";
import { UserService } from "@/services/user.service";
import { UserProvider } from "@/providers/user.provider";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { StringValue } from 'ms'
import { JwtAuthGuard } from "@/guards/jwt-auth.guard";

@Module({
  imports: [
    TypeOrmModule.forFeature([TbUser]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
     useFactory: (configService: ConfigService) => {
        const expiresIn = (configService.get<string>("JWT_EXPIRES_IN") ?? "1h") as StringValue;
        return {
          secret: configService.get<string>("JWT_SECRET") ?? 'jwtkey',
          signOptions: {
            expiresIn,
          },
        };
      },
    }),
  ],
  controllers: [UserController],
  providers: [UserService, UserProvider, JwtAuthGuard],
})

export class UserModule {};