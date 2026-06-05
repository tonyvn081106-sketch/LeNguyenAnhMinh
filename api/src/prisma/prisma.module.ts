//prisma.module.ts
import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js'; // Nhớ đuôi .js do dự án dùng nodenext

@Global() // Thêm Global để tất cả các module khác (như Users) đều dùng được Prisma mà không cần import lại
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // Export ra ngoài để các service khác gọi được
})
export class PrismaModule {}