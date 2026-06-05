//prisma.service.ts
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super(); // Không cần tham số nào cả
  }

  async onModuleInit() {
    await this.$connect();
    console.log('✅ Prisma 5.x đã kết nối thành công!');
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}