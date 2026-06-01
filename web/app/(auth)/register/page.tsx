"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/auth";

// Định nghĩa Schema Validation với Yup
const schema = yup.object({
  name: yup.string().required("Vui lòng nhập họ và tên"),
  phone: yup.string()
    .matches(/^[0-9]+$/, "Số điện thoại chỉ bao gồm số")
    .min(10, "Số điện thoại tối thiểu 10 chữ số")
    .required("Số điện thoại là bắt buộc"),
  dob: yup.string().required("Vui lòng chọn ngày sinh"),
  gender: yup.string().required("Vui lòng chọn giới tính"),
  email: yup.string().email("Email không hợp lệ").required("Email là bắt buộc"),
  password: yup.string().min(8, "Mật khẩu tối thiểu 8 ký tự").required("Mật khẩu là bắt buộc"),
  confirmPassword: yup.string()
    .oneOf([yup.ref("password")], "Mật khẩu không khớp")
    .required("Vui lòng xác nhận mật khẩu"),
});

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: any) => {
    setLoading(true);
    try {
      authService.register(data);
      alert("Đăng ký thành công!");
      router.push("/login");
    } catch (error) {
      alert("Có lỗi xảy ra, vui lòng thử lại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold mb-6 text-center">Đăng ký tài khoản</h1>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Tên */}
          <div>
            <input {...register("name")} placeholder="Họ và tên" className="w-full border p-3 rounded-lg" />
            <p className="text-red-500 text-xs mt-1">{errors.name?.message}</p>
          </div>

          {/* SĐT */}
          <div>
            <input {...register("phone")} placeholder="Số điện thoại" className="w-full border p-3 rounded-lg" />
            <p className="text-red-500 text-xs mt-1">{errors.phone?.message}</p>
          </div>

          {/* Ngày sinh & Giới tính */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <input type="date" {...register("dob")} className="w-full border p-3 rounded-lg" />
              <p className="text-red-500 text-xs mt-1">{errors.dob?.message}</p>
            </div>
            <div>
              <select {...register("gender")} className="w-full border p-3 rounded-lg h-[50px]">
                <option value="">Giới tính</option>
                <option value="male">Nam</option>
                <option value="female">Nữ</option>
              </select>
              <p className="text-red-500 text-xs mt-1">{errors.gender?.message}</p>
            </div>
          </div>

          {/* Email */}
          <div>
            <input {...register("email")} placeholder="Email" className="w-full border p-3 rounded-lg" />
            <p className="text-red-500 text-xs mt-1">{errors.email?.message}</p>
          </div>

          {/* Mật khẩu */}
          <div>
            <input {...register("password")} type="password" placeholder="Mật khẩu" className="w-full border p-3 rounded-lg" />
            <p className="text-red-500 text-xs mt-1">{errors.password?.message}</p>
          </div>

          {/* Nhập lại mật khẩu */}
          <div>
            <input {...register("confirmPassword")} type="password" placeholder="Nhập lại mật khẩu" className="w-full border p-3 rounded-lg" />
            <p className="text-red-500 text-xs mt-1">{errors.confirmPassword?.message}</p>
          </div>

          <button 
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 disabled:bg-gray-400 transition"
          >
            {loading ? "Đang đăng ký..." : "Đăng ký"}
          </button>
        </form>

        <div className="text-center mt-4 text-sm">
          <Link href="/login" className="text-blue-600 underline font-semibold">Đã có tài khoản? Đăng nhập ngay</Link>
        </div>
      </div>
    </div>
  );
}