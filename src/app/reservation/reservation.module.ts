import { Module } from '@nestjs/common';

import { ReservationService } from './services/reservation.service';
import { DatabaseModule } from '../database/database.module';
import { RestaurantModule } from '../restaurant/restaurant.module';

@Module({
  imports: [DatabaseModule, RestaurantModule],
  providers: [ReservationService],
  exports: [ReservationService],
})
export class ReservationModule {}
