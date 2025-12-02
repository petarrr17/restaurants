import { Module } from '@nestjs/common';

import { JwtModule } from '@nestjs/jwt';

import { ConfigService } from '@nestjs/config';
import { Config } from '../../config/configuration';
import { AuthService } from './auth/services/auth.service';
import { TokenService } from './token/services/token.service';
import { UsersModule } from './user/user.module';
import { TokenModule } from './token/token.module';
import { AuthController } from './auth/controllers/auth.controller';

@Module({
  imports: [
    UsersModule,
    TokenModule,
    JwtModule.registerAsync({
      useFactory: (config: ConfigService<Config>) => {
        return {
          secret: config.get('jwtSecret'),
        };
      },
      inject: [ConfigService],
      global: true,
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, TokenService],
  exports: [AuthService],
})
export class AuthModule {}
