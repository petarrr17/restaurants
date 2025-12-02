import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { AbstractRepository } from './abstract.repository';
import { Reservation } from '../schemas/reservation.schema';

@Injectable()
export class ReservationRepository extends AbstractRepository<Reservation> {
  protected readonly logger = new Logger(ReservationRepository.name);

  constructor(
    @InjectModel(Reservation.name) reservationModel: Model<Reservation>,
  ) {
    super(reservationModel);
  }
}
