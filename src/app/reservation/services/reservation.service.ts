import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { ReservationRepository } from '../../database/repositories/reservation.repository';
import { Reservation } from '../../database/schemas/reservation.schema';
import { CreateReservationInput } from '../../graphql/inputs';
import { convertToTimezone } from '../utils';
import { RESTAURANTS_TIMEZONE } from '../constants';
import { ReservationCreationDataResponseType } from '../types';
import { RestaurantRepository } from '../../database/repositories/restaurant.repository';
import { Restaurant } from '../../database/schemas/restaurant.schema';

@Injectable()
export class ReservationService {
  constructor(
    private readonly reservationRepository: ReservationRepository,
    private readonly restaurantRepository: RestaurantRepository,
  ) {}

  async createReservation(
    createReservationData: CreateReservationInput,
  ): Promise<Reservation> {
    const restaurant = await this.findRestaurantById(
      createReservationData.restaurantId,
    );

    const reservationTime = this.convertAndValidateTime(
      createReservationData.date,
      restaurant.openHour,
      restaurant.closeHour,
    );

    const reservationData = this.buildReservationData(
      createReservationData,
      reservationTime,
    );

    return this.reservationRepository.create(reservationData);
  }

  async getReservationsByRestaurantId(
    restaurantId: Types.ObjectId,
  ): Promise<Reservation[]> {
    return this.reservationRepository.find({
      restaurantId: restaurantId,
    });
  }

  async getReservationCountByRestaurantId(
    restaurantId: Types.ObjectId,
  ): Promise<number> {
    return this.reservationRepository.count({
      restaurantId: restaurantId,
    });
  }

  private async findRestaurantById(id: string): Promise<Restaurant> {
    const restaurant = await this.restaurantRepository.findOne({ _id: id });
    if (!restaurant) {
      throw new NotFoundException(`Restaurant with ID ${id} not found`);
    }
    return restaurant;
  }

  private convertAndValidateTime(
    date: string,
    openHour: string,
    closeHour: string,
  ): Date {
    const { fullDate, hoursMinutes } = convertToTimezone(
      RESTAURANTS_TIMEZONE,
      date,
    );

    if (hoursMinutes < openHour || hoursMinutes > closeHour) {
      throw new BadRequestException(
        `Reservation time ${hoursMinutes} is outside restaurant hours (${openHour} - ${closeHour})`,
      );
    }

    return fullDate;
  }

  private buildReservationData(
    input: CreateReservationInput,
    date: Date,
  ): ReservationCreationDataResponseType {
    return {
      ...input,
      date,
      restaurantId: new Types.ObjectId(input.restaurantId),
    };
  }
}
