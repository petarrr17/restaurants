import { Injectable } from '@nestjs/common';
import { UserRepository } from '../../../database/repositories/user.repository';
import { User } from '../../../database/schemas/user.schema';
import { UserRole } from '../types';

@Injectable()
export class UsersService {
  constructor(private readonly userRepository: UserRepository) {}

  async findOneById(id: string): Promise<Partial<User> | null> {
    const user = await this.userRepository.findById(id);
    if (!user) return null;

    return {
      email: user.email,
      _id: user._id,
      role: user.role,
      createdAt: user.createdAt,
    };
  }

  async findOne(email: string): Promise<User | null> {
    return this.userRepository.findByEmail(email);
  }

  async createUser(userData: {
    email: string;
    password: string;
    st: string;
    role?: UserRole;
  }): Promise<User> {
    return this.userRepository.createUser({
      email: userData.email,
      password: userData.password,
      st: userData.st,
      role: userData.role || UserRole.OPERATOR,
    });
  }

  async deleteUser(id: string): Promise<boolean> {
    return this.userRepository.deleteById(id);
  }

  async emailExists(email: string): Promise<boolean> {
    return this.userRepository.emailExists(email);
  }

  async updateUser(
    id: string,
    userData: Partial<{
      password: string;
      st: string;
      email: string;
      role: UserRole;
    }>,
  ): Promise<User | null> {
    return this.userRepository.findOneAndUpdate({ _id: id }, userData);
  }
}
