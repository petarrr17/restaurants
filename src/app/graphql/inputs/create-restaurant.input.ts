import { InputType, Field } from '@nestjs/graphql';
import { IsString, IsNotEmpty } from 'class-validator';
import { IsHourMinuteFormat } from '../validators/is-hour-minute-format';

@InputType()
export class CreateRestaurantInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  name: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  @IsHourMinuteFormat()
  openHour: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  @IsHourMinuteFormat()
  closeHour: string;
}
