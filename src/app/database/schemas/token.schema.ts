import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { AbstractDocument } from './abstract.schema';
import { Types } from 'mongoose';
import { User } from './user.schema';

@Schema()
export class Token extends AbstractDocument {
  @Prop({ required: true })
  refreshToken: string;

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: true,
  })
  userId: User['_id'];

  @Prop({ type: Date, default: Date.now })
  createdAt: Date;
}

export const TokenSchema = SchemaFactory.createForClass(Token);
