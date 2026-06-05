//api/src/dto/create-user.dto.ts
import { IsString, IsEmail, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString() name: string;
  @IsString() phone: string;
  @IsString() dob: string;
  @IsString() gender: string;
  @IsEmail() email: string;
  @MinLength(8) password: string;
  @IsString() confirmPassword: string;
}