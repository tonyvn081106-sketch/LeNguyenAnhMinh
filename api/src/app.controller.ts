//api/src/app.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('auth')
export class AppController {
  
  @Post('register')
  async register(@Body() createUserDto: CreateUserDto) {
    console.log("Dữ liệu nhận được:", createUserDto);
    // Đây là nơi bạn sẽ thêm logic lưu vào MongoDB bằng Prisma
    return { success: true, message: "Đăng ký thành công!" };
  }
}