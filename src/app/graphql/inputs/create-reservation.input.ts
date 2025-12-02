import { InputType, Field, ID } from '@nestjs/graphql';
import { IsString, IsNotEmpty, IsDateString } from 'class-validator';

@InputType()
export class CreateReservationInput {
  @Field(() => ID)
  @IsString()
  @IsNotEmpty()
  restaurantId: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  guestName: string;

  @Field()
  @IsDateString({}, { message: 'date must be a valid ISO date string' })
  @IsNotEmpty()
  date: string;
}
