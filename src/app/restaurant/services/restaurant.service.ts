import { Injectable, NotFoundException } from '@nestjs/common';

import { RestaurantRepository } from '../../database/repositories/restaurant.repository';
import { Restaurant } from '../../database/schemas/restaurant.schema';
import { CreateRestaurantInput } from '../../graphql/inputs';

@Injectable()
export class RestaurantService {
  constructor(private readonly restaurantRepository: RestaurantRepository) {}

  async createRestaurant(input: CreateRestaurantInput): Promise<Restaurant> {
    return this.restaurantRepository.create(input);
  }

  async getRestaurant(id: string): Promise<Restaurant> {
    return this.findRestaurantById(id);
  }

  async getAllRestaurants(): Promise<Restaurant[]> {
    return this.restaurantRepository.find({});
  }
  private async findRestaurantById(id: string): Promise<Restaurant> {
    const restaurant = await this.restaurantRepository.findOne({ _id: id });

    if (!restaurant) {
      throw new NotFoundException(`Restaurant with ID ${id} not found`);
    }

    return restaurant;
  }
}
