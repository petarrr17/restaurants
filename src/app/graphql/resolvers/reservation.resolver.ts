import {
  Resolver,
  Mutation,
  Args,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { Reservation } from '../types/reservation.type';
import { Restaurant } from '../types/restaurant.type';
import { CreateReservationInput } from '../inputs';
import { ReservationService } from '../../reservation/services/reservation.service';
import { RestaurantService } from '../../restaurant/services/restaurant.service';

@Resolver(() => Reservation)
export class ReservationResolver {
  constructor(
    private readonly reservationService: ReservationService,
    private readonly restaurantService: RestaurantService,
  ) {}

  @Mutation(() => Reservation)
  async createReservation(
    @Args('input') input: CreateReservationInput,
  ): Promise<Reservation> {
    return await this.reservationService.createReservation({
      restaurantId: input.restaurantId,
      guestName: input.guestName,
      date: input.date,
    });
  }

  @ResolveField(() => Restaurant)
  async restaurant(@Parent() reservation: Reservation): Promise<Restaurant> {
    return await this.restaurantService.getRestaurant(
      reservation.restaurantId.toString(),
    );
  }
}
