//web/app/(auth)/forgot-password/page.tsx
"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/auth";

const schema = yup.object().shape({
  email: yup.string().email("Email không hợp lệ").required("Bắt buộc"),
  code: yup.string().when("$step", { is: 2, then: (s) => s.required("Nhập mã"), otherwise: (s) => s.notRequired() }),
  password: yup.string().when("$step", { is: 2, then: (s) => s.min(8, "Tối thiểu 8 ký tự").required("Bắt buộc"), otherwise: (s) => s.notRequired() }),
});

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1);
  const [userEmail, setUserEmail] = useState("");
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema), context: { step } });

  const onSubmit = async (data: any) => {
    if (step === 1) {
      const res = await authService.forgotPassword(data.email);
      if (res.success) { setUserEmail(data.email); setStep(2); } else alert(res.message);
    } else {
      const res = await authService.resetPassword(userEmail, data.code, data.password);
      if (res.success) { alert("Đổi mật khẩu thành công!"); router.push("/login"); } else alert(res.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit(onSubmit)} className="w-[400px] bg-white p-8 rounded-xl shadow-lg space-y-4">
        <h1 className="text-xl font-bold text-center">{step === 1 ? "Quên mật khẩu" : "Xác thực mã"}</h1>
        <input {...register("email")} readOnly={step === 2} placeholder="Nhập email" className="w-full border p-3 rounded-lg" />
        {step === 2 && (
          <>
            <input {...register("code")} placeholder="Nhập mã xác nhận" className="w-full border p-3 rounded-lg" />
            <input {...register("password")} type="password" placeholder="Mật khẩu mới" className="w-full border p-3 rounded-lg" />
          </>
        )}
        <button className="w-full bg-black text-white py-3 rounded-lg">{step === 1 ? "Gửi mã" : "Cập nhật"}</button>
      </form>
    </div>
  );
}