// Ví dụ: Trong app.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service'; // Đường dẫn đến file của bạn

@Injectable()
export class AppService {
  // Khi bạn khai báo trong constructor thế này, NestJS mới khởi tạo PrismaService
  constructor(private readonly prisma: PrismaService) {}

  getHello(): string {
    return 'Hello World!';
  }
}