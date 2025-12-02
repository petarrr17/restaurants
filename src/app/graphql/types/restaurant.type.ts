import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Reservation } from './reservation.type';
import { Types } from 'mongoose';

@ObjectType()
export class Restaurant {
  @Field(() => ID)
  _id: Types.ObjectId;

  @Field()
  name: string;

  @Field()
  openHour: string;

  @Field()
  closeHour: string;

  @Field(() => [Reservation], { nullable: true })
  reservations?: Reservation[];

  @Field(() => Number, { nullable: true })
  reservationCount?: number;
}
