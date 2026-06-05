//web/lib/auth.ts
import axios from 'axios';

// Cấu hình axios base
const api = axios.create({
  baseURL: 'http://localhost:3001', // Địa chỉ server NestJS của bạn
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authService = {
  // Đăng ký người dùng
  register: async (data: any) => {
    try {
      const response = await api.post('/users/register', data);
      return { success: true, data: response.data };
    } catch (error: any) {
      return { 
        success: false, 
        message: error.response?.data?.message || "Đăng ký thất bại!" 
      };
    }
  },

  // Đăng nhập
  login: async (data: any) => {
    try {
      const response = await api.post('/auth/login', data);
      // Lưu token vào localStorage để dùng cho các request sau này
      localStorage.setItem('access_token', response.data.access_token);
      return { success: true };
    } catch (error: any) {
      return { 
        success: false, 
        message: error.response?.data?.message || "Sai email hoặc mật khẩu!" 
      };
    }
  },

  // Quên mật khẩu - Bước 1: Gửi email
  forgotPassword: async (email: string) => {
    try {
      await api.post('/auth/forgot-password', { email });
      return { success: true };
    } catch (error: any) {
      return { success: false, message: "Email không tồn tại!" };
    }
  },

  // Đổi mật khẩu - Bước 2: Xác nhận và đổi
  resetPassword: async (email: string, code: string, password: string) => {
    try {
      await api.post('/auth/reset-password', { email, code, password });
      return { success: true };
    } catch (error: any) {
      return { success: false, message: error.response?.data?.message || "Đổi mật khẩu thất bại!" };
    }
  }
};