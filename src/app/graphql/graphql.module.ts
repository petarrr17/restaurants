import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { RestaurantModule } from '../restaurant/restaurant.module';
import { ReservationModule } from '../reservation/reservation.module';
import { RestaurantResolver, ReservationResolver } from './resolvers';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/app/graphql/schema.gql'),
      sortSchema: true,
    }),
    RestaurantModule,
    ReservationModule,
  ],
  providers: [RestaurantResolver, ReservationResolver],
})
export class AppGraphQLModule {}
