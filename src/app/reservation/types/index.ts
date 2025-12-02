import { Types } from 'mongoose';
import { Reservation } from '../../database/schemas/reservation.schema';

export type ReservationCreationDataResponseType = Omit<Reservation, '_id'> & {
  restaurantId: Types.ObjectId;
};
