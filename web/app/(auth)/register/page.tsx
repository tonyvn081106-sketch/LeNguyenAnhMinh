//web/app/(auth)/register/page.tsx
"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/auth";
import { Eye, EyeOff } from "lucide-react"; // Đảm bảo đã cài lucide-react

const schema = yup.object({
  name: yup.string().required("Vui lòng nhập họ và tên"),
  phone: yup.string().matches(/^[0-9]+$/, "Chỉ bao gồm số").min(10, "Tối thiểu 10 số").required("Bắt buộc"),
  dob: yup.string().required("Vui lòng chọn ngày sinh"),
  gender: yup.string().required("Vui lòng chọn giới tính"),
  email: yup.string().email("Email không hợp lệ").required("Bắt buộc"),
  password: yup.string().min(8, "Tối thiểu 8 ký tự").required("Bắt buộc"),
  confirmPassword: yup.string().oneOf([yup.ref("password")], "Mật khẩu không khớp").required("Bắt buộc"),
});

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({ 
    resolver: yupResolver(schema) 
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const res = await authService.register(data);
      if (res.success) {
        alert("Đăng ký thành công!");
        router.push("/login");
      } else {
        alert(res.message || "Đăng ký thất bại!");
      }
    } catch (error) {
      console.error("Lỗi kết nối:", error);
      alert("Không thể kết nối đến máy chủ. Vui lòng kiểm tra API (cổng 3001).");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl space-y-4">
        <h1 className="text-2xl font-bold text-center">Đăng ký tài khoản</h1>
        
        <div>
           <input {...register("name")} placeholder="Họ và tên" className="w-full border p-3 rounded-lg" />
           <p className="text-red-500 text-sm">{errors.name?.message}</p>
        </div>

        <div>
           <input {...register("phone")} placeholder="Số điện thoại" className="w-full border p-3 rounded-lg" />
           <p className="text-red-500 text-sm">{errors.phone?.message}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <input type="date" {...register("dob")} className="w-full border p-3 rounded-lg" />
            <p className="text-red-500 text-sm">{errors.dob?.message}</p>
          </div>
          <div>
            <select {...register("gender")} className="w-full border p-3 rounded-lg">
                <option value="">Giới tính</option><option value="male">Nam</option><option value="female">Nữ</option>
            </select>
            <p className="text-red-500 text-sm">{errors.gender?.message}</p>
          </div>
        </div>

        <div>
           <input {...register("email")} placeholder="Email" className="w-full border p-3 rounded-lg" />
           <p className="text-red-500 text-sm">{errors.email?.message}</p>
        </div>

        {/* Input Mật khẩu có icon mắt */}
        <div className="relative">
           <input {...register("password")} type={showPassword ? "text" : "password"} placeholder="Mật khẩu" className="w-full border p-3 rounded-lg" />
           <button type="button" className="absolute right-3 top-3.5 text-gray-500" onClick={() => setShowPassword(!showPassword)}>
             {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
           </button>
           <p className="text-red-500 text-sm">{errors.password?.message}</p>
        </div>

        <div className="relative">
           <input {...register("confirmPassword")} type={showConfirmPassword ? "text" : "password"} placeholder="Nhập lại mật khẩu" className="w-full border p-3 rounded-lg" />
           <button type="button" className="absolute right-3 top-3.5 text-gray-500" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
             {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
           </button>
           <p className="text-red-500 text-sm">{errors.confirmPassword?.message}</p>
        </div>

        <button disabled={loading} className="w-full bg-black text-white py-3 rounded-lg font-bold">
            {loading ? "Đang xử lý..." : "Đăng ký"}
        </button>
      </form>
    </div>
  );
}