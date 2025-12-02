import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { AbstractRepository } from './abstract.repository';
import { User } from '../schemas/user.schema';

@Injectable()
export class UserRepository extends AbstractRepository<User> {
  protected readonly logger = new Logger(UserRepository.name);

  constructor(@InjectModel(User.name) userModel: Model<User>) {
    super(userModel);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.findOne({ email });
  }

  async findById(id: string): Promise<User | null> {
    return this.findOne({ _id: id });
  }

  async deleteById(id: string): Promise<boolean> {
    return this.deleteByProperty({ _id: id });
  }

  async emailExists(email: string): Promise<boolean> {
    const user = await this.findByEmail(email);
    return !!user;
  }

  async createUser(
    userData: Omit<User, '_id' | 'createdAt' | 'updatedAt'>,
  ): Promise<User> {
    return this.create({
      ...userData,
      createdAt: new Date(),
    });
  }
}
