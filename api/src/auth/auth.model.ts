import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginAuthModel {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}

export class ForgotPasswordAuthModel {
  @IsEmail()
  email: string;
}

export class ResetPasswordAuthModel {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;
}

export class AuthUserModel {
  id: string;
  email: string;
  name: string;
}

export class AuthLoginResponseModel {
  access_token: string;
  user: AuthUserModel;
}
