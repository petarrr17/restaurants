import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { UsersService } from '../user/services/user.service';
import { RegisterDto } from '../auth/dto/register-dto';

@Injectable()
export class ValidateRegister implements PipeTransform {
  constructor(private usersService: UsersService) {}
  async transform(user: RegisterDto) {
    const emailExists = await this.usersService.emailExists(user.email);

    if (emailExists) throw new BadRequestException('Invalid input.');
    return user;
  }
}
