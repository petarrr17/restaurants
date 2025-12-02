import {
  Resolver,
  Query,
  Mutation,
  Args,
  ID,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { Restaurant } from '../types/restaurant.type';
import { CreateRestaurantInput } from '../inputs';
import { RestaurantService } from '../../restaurant/services/restaurant.service';
import { ReservationService } from '../../reservation/services/reservation.service';
import { Reservation } from '../types/reservation.type';
import { ParseObjectIdPipe } from '@nestjs/mongoose';

@Resolver(() => Restaurant)
export class RestaurantResolver {
  constructor(
    private readonly restaurantService: RestaurantService,
    private readonly reservationService: ReservationService,
  ) {}

  @Query(() => Restaurant, { name: 'getRestaurant' })
  async getRestaurant(
    @Args('id', { type: () => ID }, ParseObjectIdPipe) id: string,
  ): Promise<Restaurant> {
    return await this.restaurantService.getRestaurant(id);
  }

  @Query(() => [Restaurant], { name: 'getRestaurants' })
  async getRestaurants(): Promise<Restaurant[]> {
    return await this.restaurantService.getAllRestaurants();
  }

  @Mutation(() => Restaurant)
  async createRestaurant(
    @Args('input') input: CreateRestaurantInput,
  ): Promise<Restaurant> {
    return await this.restaurantService.createRestaurant(input);
  }

  @ResolveField(() => [Reservation])
  async reservations(@Parent() restaurant: Restaurant): Promise<Reservation[]> {
    return await this.reservationService.getReservationsByRestaurantId(
      restaurant._id,
    );
  }

  @ResolveField(() => Number)
  async reservationCount(@Parent() restaurant: Restaurant): Promise<number> {
    return this.reservationService.getReservationCountByRestaurantId(
      restaurant._id,
    );
  }
}
