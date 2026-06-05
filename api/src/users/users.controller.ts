import { Controller, Post, Body } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Controller('users')
export class UsersController {
  constructor(private readonly prisma: PrismaService) {}

 @Post('register')
async register(@Body() data: any) {
  try {
    // 1. Tách các trường không cần lưu vào DB
    const { confirmPassword, ...userData } = data; 
    
    // 2. Hash mật khẩu
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    
    // 3. Đảm bảo dữ liệu gửi vào prisma.user.create khớp 100% với model User
    // Bạn cần map các trường từ form vào đúng tên trường trong schema
    const result = await this.prisma.user.create({
      data: { 
        name: userData.name,       // Tên field trong schema là 'name'
        phone: userData.phone,     // Tên field trong schema là 'phone'
        dob: userData.dob,         // Tên field trong schema là 'dob'
        gender: userData.gender,   // Tên field trong schema là 'gender'
        email: userData.email,     // Tên field trong schema là 'email'
        password: hashedPassword   // Tên field trong schema là 'password'
      },
    });
    
    return { success: true, message: "Đăng ký thành công!", data: result };
  } catch (error: any) {
    console.error("Lỗi chi tiết:", error);
    
    // Xử lý lỗi trùng email (P2002)
    if (error.code === 'P2002') {
        return { success: false, message: "Email này đã được sử dụng!" };
    }
    return { success: false, message: "Lỗi hệ thống: " + (error.message || "Không xác định") };
  }
}
}