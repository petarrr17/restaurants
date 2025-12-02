import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { SchemaTypes } from 'mongoose';
import { AbstractDocument } from './abstract.schema';
import { Restaurant } from './restaurant.schema';

@Schema()
export class Reservation extends AbstractDocument {
  @Prop({ type: SchemaTypes.ObjectId, required: true, ref: Restaurant.name })
  restaurantId: Restaurant['_id'];

  @Prop({ required: true })
  guestName: string;

  @Prop({ required: true, type: Date })
  date: Date;
}

export const ReservationSchema = SchemaFactory.createForClass(Reservation);
