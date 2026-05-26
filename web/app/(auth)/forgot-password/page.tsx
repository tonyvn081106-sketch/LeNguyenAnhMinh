"use client"

import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"

const schema = yup.object({
    email: yup
        .string()
        .email("Email không hợp lệ")
        .required("Email là bắt buộc"),
    password: yup 
        .string()
        .min(8, "Mật khẩu ít nhất 8 ký tự")
        .required("Password là bắt buộc")
})

export default function ForgotPasswordPage() {
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = (data: any) => {
    console.log(data);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-[400px] bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-5 text-center">
          Đặt lại mật khẩu
        </h1>

        <form 
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
        >
          <input
            type="email"
            placeholder="Email"
            {...register("email")}
            className="w-full border p-3 rounded-lg"
          />
          <p
            className="text-red-500 text-sm"
          >
            {errors.email?.message}
          </p>

          <input
            type="password"
            placeholder="Password"
            {...register("password")}
            className="w-full border p-3 rounded-lg"
          />
          <p
            className="text-red-500 text-sm"
          >
            {errors.password?.message}
          </p>

          <button
            className="w-full bg-black text-white py-3 rounded-lg"
          >
            Đặt lại mật khẩu
          </button>
        </form>
      </div>
    </div>
  )
}