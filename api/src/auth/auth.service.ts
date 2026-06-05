//api/src/auth/auth.service.ts
import {
  Injectable,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import type {
  AuthLoginResponseModel,
  LoginAuthModel,
  ResetPasswordAuthModel,
} from './auth.model';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  // 1. Logic Đăng nhập
  async login(loginDto: LoginAuthModel): Promise<AuthLoginResponseModel> {
    const user = await this.prisma.user.findUnique({
      where: { email: loginDto.email },
    });
    if (!user || !(await bcrypt.compare(loginDto.password, user.password))) {
      throw new UnauthorizedException('Sai email hoặc mật khẩu!');
    }
    // Sau này thay 'dummy-token' bằng JWT thực tế sử dụng @nestjs/jwt
    return {
      access_token: 'dummy-token',
      user: { id: user.id, email: user.email, name: user.name },
    };
  }

  // 2. Logic Quên mật khẩu
  async forgotPassword(email: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new NotFoundException('Email không tồn tại!');
    }
    // Ở đây: Tạo mã OTP và gửi qua Email (Sử dụng Nodemailer)
    return { success: true, message: 'Mã xác nhận đã được gửi!' };
  }

  // 3. Logic Đổi mật khẩu
  async resetPassword(resetDto: ResetPasswordAuthModel) {
    const user = await this.prisma.user.findUnique({
      where: { email: resetDto.email },
    });
    if (!user) throw new NotFoundException('Người dùng không tồn tại!');

    const hashedPassword = await bcrypt.hash(resetDto.password, 10);
    await this.prisma.user.update({
      where: { email: resetDto.email },
      data: { password: hashedPassword },
    });
    return { success: true, message: 'Đổi mật khẩu thành công!' };
  }
}
