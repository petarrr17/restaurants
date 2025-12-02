import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { AbstractDocument } from './abstract.schema';

@Schema()
export class Restaurant extends AbstractDocument {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  openHour: string;

  @Prop({ required: true })
  closeHour: string;
}

export const RestaurantSchema = SchemaFactory.createForClass(Restaurant);
