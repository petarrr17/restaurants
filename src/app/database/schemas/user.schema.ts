import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { AbstractDocument } from './abstract.schema';
import { UserRole } from '../../auth/user/types';

@Schema()
export class User extends AbstractDocument {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true })
  st: string;

  @Prop({ type: String, enum: UserRole, default: UserRole.OPERATOR })
  role: UserRole;

  @Prop({ type: Date, default: Date.now })
  createdAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
