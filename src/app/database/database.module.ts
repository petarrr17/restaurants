import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Restaurant, RestaurantSchema } from './schemas/restaurant.schema';
import { Reservation, ReservationSchema } from './schemas/reservation.schema';
import { User, UserSchema } from './schemas/user.schema';
import { Token, TokenSchema } from './schemas/token.schema';
import { RestaurantRepository } from './repositories/restaurant.repository';
import { ReservationRepository } from './repositories/reservation.repository';
import { UserRepository } from './repositories/user.repository';
import { TokenRepository } from './repositories/token.repository';
import { MongoMemoryServer } from 'mongodb-memory-server';

@Global()
@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        if (process.env.NODE_ENV === 'test') {
          const mongod = await MongoMemoryServer.create();
          global.__MONGOD__ = mongod;
          const uri = mongod.getUri();
          return { uri };
        }
        return { uri: configService.get<string>('MONGODB_URI') };
      },
    }),
    MongooseModule.forFeature([
      { name: Restaurant.name, schema: RestaurantSchema },
      { name: Reservation.name, schema: ReservationSchema },
      { name: User.name, schema: UserSchema },
      { name: Token.name, schema: TokenSchema },
    ]),
  ],
  providers: [
    RestaurantRepository,
    ReservationRepository,
    UserRepository,
    TokenRepository,
  ],
  exports: [
    RestaurantRepository,
    ReservationRepository,
    UserRepository,
    TokenRepository,
  ],
})
export class DatabaseModule {}
