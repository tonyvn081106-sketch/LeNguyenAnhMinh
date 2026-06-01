"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/auth";

// Định nghĩa Schema với context là step
const schema = yup.object().shape({
  email: yup.string().email("Email không hợp lệ").required("Bắt buộc nhập email"),
  // Chỉ validate code và password nếu step = 2
  code: yup.string().when("$step", {
    is: 2,
    then: (s) => s.required("Vui lòng nhập mã xác nhận"),
    otherwise: (s) => s.notRequired(),
  }),
  password: yup.string().when("$step", {
    is: 2,
    then: (s) => s.min(8, "Mật khẩu tối thiểu 8 ký tự").required("Bắt buộc"),
    otherwise: (s) => s.notRequired(),
  }),
});

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1);
  const [userEmail, setUserEmail] = useState("");
  const [generatedCode, setGeneratedCode] = useState("");
  const router = useRouter();

  // Khởi tạo form với resolver nhận vào context { step }
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    context: { step }, 
  });

  const onSubmit = (data: any) => {
    if (step === 1) {
      const users = authService.getUsers();
      const userExists = users.find((u: any) => u.email === data.email);
      if (userExists) {
        // Giả lập gửi mã
        setGeneratedCode("123456");
        setUserEmail(data.email);
        alert("Mã xác nhận là: 123456");
        setStep(2);
      } else {
        alert("Email không tồn tại!");
      }
    } else {
      if (data.code === generatedCode) {
        const res = authService.resetPassword(userEmail, data.password);
        if (res.success) {
          alert("Đổi mật khẩu thành công!");
          router.push("/login");
        } else {
          alert(res.message);
        }
      } else {
        alert("Mã xác nhận không đúng!");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit(onSubmit)} className="w-[400px] bg-white p-8 rounded-xl shadow-lg space-y-4">
        <h1 className="text-2xl font-bold text-center">
          {step === 1 ? "Quên mật khẩu" : "Xác thực mã"}
        </h1>

        {/* Input Email */}
        <div>
          <input 
            {...register("email")} 
            readOnly={step === 2} 
            placeholder="Nhập email" 
            className={`w-full border p-3 rounded-lg ${step === 2 ? 'bg-gray-100' : ''}`} 
          />
          <p className="text-red-500 text-xs mt-1">{errors.email?.message}</p>
        </div>

        {/* Input cho Bước 2 */}
        {step === 2 && (
          <>
            <div>
              <input {...register("code")} placeholder="Nhập mã (123456)" className="w-full border p-3 rounded-lg" />
              <p className="text-red-500 text-xs mt-1">{errors.code?.message}</p>
            </div>
            <div>
              <input {...register("password")} type="password" placeholder="Mật khẩu mới" className="w-full border p-3 rounded-lg" />
              <p className="text-red-500 text-xs mt-1">{errors.password?.message}</p>
            </div>
          </>
        )}

        <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
          {step === 1 ? "Gửi mã xác nhận" : "Cập nhật mật khẩu"}
        </button>
      </form>
    </div>
  );
}