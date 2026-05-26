"use client"

import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"

const schema = yup.object({
    name: yup
        .string()
        .required("Tên là bắt buộc"),
    phone: yup  
        .string()
        .matches(/^[0-9]+$/, "Số điện thoại không hợp lệ")
        .min(10, "Số điện thoại tối thiểu 10 số")
        .required("Hãy nhập số điên thoại của bạn"),
    email: yup
        .string()
        .email("Email không hợp lệ")
        .required("Email là bắt buộc"),
    password: yup 
        .string()
        .min(8, "Mật khẩu ít nhất 8 ký tự")
        .required("Password là bắt buộc"),
    confirmPassword: yup
        .string()
        .oneOf(
            [yup.ref("password")], "Mật khẩu không khớp"
        )
        .required("Xác nhận mật khẩu là bắt buộc"),
})

export default function RegisterPage() {
    const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = (data: any) => {
    console.log(data);
    reset()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-[400px] bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-5 text-center">
          Register
        </h1>

        <form 
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
        >
          <input
            type="text"
            placeholder="Name"
            {...register("name")}
            className="w-full border p-3 rounded-lg"
          />
          <p
            className="text-red-500 text-sm"
          >
            {errors.name?.message}
          </p>

          <input
            type="tel"
            placeholder="Phone number"
            {...register("phone")}
            className="w-full border p-3 rounded-lg"
          />
          <p
            className="text-red-500 text-sm"
          >
            {errors.phone?.message}
          </p>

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

          <input
            type="password"
            placeholder="Confirm Password"
            {...register("confirmPassword")}
            className="w-full border p-3 rounded-lg"
          />
          <p
            className="text-red-500 text-sm"
          >
            {errors.confirmPassword?.message}
          </p>

          <button
            className="w-full bg-black text-white py-3 rounded-lg"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  )
}