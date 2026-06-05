import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('register', () => {
    it('should return register success message', async () => {
      await expect(
        appController.register({
          name: 'Test User',
          phone: '0123456789',
          dob: '2000-01-01',
          gender: 'male',
          email: 'test@example.com',
          password: 'password123',
          confirmPassword: 'password123',
        }),
      ).resolves.toEqual({
        success: true,
        message: 'Đăng ký thành công!',
      });
    });
  });
});
