import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './app/database/database.module';
import * as Joi from 'joi';
import { RestaurantModule } from './app/restaurant/restaurant.module';
import { ReservationModule } from './app/reservation/reservation.module';
import { AppGraphQLModule } from './app/graphql/graphql.module';
import { AuthModule } from './app/auth/auth.module';
import config from './config/configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        MONGODB_URI: Joi.string().uri().required(),
        HASH_SECRET: Joi.string().required(),
        JWT_SECRET: Joi.string().required(),
        ACCESS_EXPIRATION: Joi.string().required(),
        REFRESH_EXPIRATION: Joi.string().required(),
      }),
      load: [config],
    }),
    AuthModule,
    DatabaseModule,
    AppGraphQLModule,
    RestaurantModule,
    ReservationModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
