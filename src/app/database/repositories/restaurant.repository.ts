import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { AbstractRepository } from './abstract.repository';
import { Restaurant } from '../schemas/restaurant.schema';

@Injectable()
export class RestaurantRepository extends AbstractRepository<Restaurant> {
  protected readonly logger = new Logger(RestaurantRepository.name);

  constructor(
    @InjectModel(Restaurant.name) restaurantModel: Model<Restaurant>,
  ) {
    super(restaurantModel);
  }
}
