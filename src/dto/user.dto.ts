import { IsEmail, IsNotEmpty, IsString, Matches } from 'class-validator';
import { ValidatorHelper } from '@/helpers/validator.helper';
import { ApiProperty } from '@nestjs/swagger';

export class LoginUserDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    example: 'Password123',
    description: 'Minimum 8 chars, at least one digit and one uppercase letter',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^(?=.*\d)(?=.*[A-Z]).{8,}$/)
  password: string;
}

export class RegisterNewUserDto extends LoginUserDto {
  @ApiProperty({ example: 'Password123' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^(?=.*\d)(?=.*[A-Z]).{8,}$/)
  @ValidatorHelper.Match('password', { message: 'confirm_password_mismatch' })
  confirmPassword: string;
}