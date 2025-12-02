import {
  IsEmail,
  IsNotEmpty,
  MaxLength,
  MinLength,
  IsEnum,
  IsOptional,
} from 'class-validator';
import { UserRole } from '../../user/types';

export class RegisterDto {
  @IsEmail()
  @MaxLength(255)
  @IsNotEmpty()
  email: string;

  @MinLength(8, {
    message: 'password too short',
  })
  @MaxLength(20, {
    message: 'password too long',
  })
  @IsNotEmpty()
  password: string;

  @IsOptional()
  @IsEnum(UserRole, {
    message: 'role must be either Operator or Admin',
  })
  role?: UserRole;
}
