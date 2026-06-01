"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { authService } from "@/lib/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";

const schema = yup.object({
  email: yup.string().email("Email không hợp lệ").required("Bắt buộc nhập email"),
  password: yup.string().min(8, "Mật khẩu tối thiểu 8 ký tự").required("Bắt buộc nhập mật khẩu"),
});

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    const res = authService.login(data);
    if (res.success) {
      router.push("/");
      router.refresh();
    } else {
      alert(res.message); // Có thể thay bằng toast message sau này
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-[400px] bg-white p-8 rounded-xl shadow-lg space-y-4">
        <h1 className="text-2xl font-bold text-center">Đăng nhập</h1>
        
        {/* Email */}
        <div>
          <input {...register("email")} placeholder="Email" className="w-full border p-3 rounded-lg" />
          <p className="text-red-500 text-xs mt-1">{errors.email?.message}</p>
        </div>

        {/* Password */}
        <div>
          <input {...register("password")} type="password" placeholder="Mật khẩu" className="w-full border p-3 rounded-lg" />
          <p className="text-red-500 text-xs mt-1">{errors.password?.message}</p>
        </div>

        <button 
          disabled={loading}
          className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 disabled:bg-gray-400 transition"
        >
          {loading ? "Đang đăng nhập..." : "Login"}
        </button>

        <div className="text-center text-sm space-x-2">
          <Link href="/register" className="text-blue-600 underline">Đăng ký</Link>
          <span className="text-gray-300">|</span>
          <Link href="/forgot-password" className="text-gray-500 underline">Quên mật khẩu?</Link>
        </div>
      </form>
    </div>
  );
}