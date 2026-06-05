import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersController } from './users/users.controller'; // 1. Import nó
import { PrismaModule } from './prisma/prisma.module';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';

@Module({
  imports: [PrismaModule],
  controllers: [AppController, UsersController, AuthController], // 2. Thêm vào mảng này
  providers: [AppService, AuthService],
})
export class AppModule {}
