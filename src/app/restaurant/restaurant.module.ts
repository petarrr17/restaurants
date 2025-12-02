import { Module } from '@nestjs/common';

import { RestaurantService } from './services/restaurant.service';

@Module({
  providers: [RestaurantService],
  exports: [RestaurantService],
})
export class RestaurantModule {}
