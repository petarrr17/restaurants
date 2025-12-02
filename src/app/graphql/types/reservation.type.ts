import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Restaurant } from './restaurant.type';
import { Types } from 'mongoose';

@ObjectType()
export class Reservation {
  @Field(() => ID)
  _id: Types.ObjectId;

  @Field(() => ID)
  restaurantId: Types.ObjectId;

  @Field()
  guestName: string;

  @Field()
  date: Date;

  @Field(() => Restaurant, { nullable: true })
  restaurant?: Restaurant;
}
