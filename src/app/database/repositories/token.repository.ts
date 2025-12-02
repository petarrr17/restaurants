import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { AbstractRepository } from './abstract.repository';
import { Token } from '../schemas/token.schema';

@Injectable()
export class TokenRepository extends AbstractRepository<Token> {
  protected readonly logger = new Logger(TokenRepository.name);

  constructor(@InjectModel(Token.name) tokenModel: Model<Token>) {
    super(tokenModel);
  }

  async findByRefreshToken(refreshToken: string): Promise<Token | null> {
    return this.findOne({ refreshToken });
  }

  async findByUserId(userId: string): Promise<Token[]> {
    return this.find({ userId });
  }

  async deleteByUserId(userId: string): Promise<boolean> {
    return this.deleteByProperty({ userId });
  }

  async deleteByRefreshToken(refreshToken: string): Promise<boolean> {
    return this.deleteByProperty({ refreshToken });
  }
}
