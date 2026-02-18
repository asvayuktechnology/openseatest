"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import TextInput from "../ui/common/input/TextInput";
import Button from "../ui/common/input/Button";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { generateCaptcha } from "@/utils";
import Link from "next/link";
import { useLogin } from "@/services/authService";
import { LuRefreshCcw } from "react-icons/lu";
import toast from "react-hot-toast";
import useCookie from "@/hooks/useCookies";
import { useRouter } from 'next/navigation'
import { useAuth } from "@/hooks/useAuth";
export const validationSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
  captcha: z.string().min(1, "Captcha is required"),
});

type LoginFormData = z.infer<typeof validationSchema>;

export default function Login() {
  const auth = useAuth();
  const router = useRouter();
  const [captcha, setCaptcha] = useState({ question: "", answer: 0 });
  const [showPassword, setShowPassword] = useState(false);
  const { setCookie } = useCookie<string>("authToken");
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
  } = useForm<LoginFormData>({
    resolver: zodResolver(validationSchema),
  });

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
  };
  const onSuccess = (result: any) => {
    if (result) {
      toast.success(result.message || "Login successful");
      setCookie(result.token, {
        expires: 7, // Expires in 7 days
        secure: false,
        sameSite: "strict",
      });
      auth.setIsLoggedIn(true)
    }
  };

  const onError = (err: any) => {
    const message =
      err?.response?.data?.message || err?.message || "Login failed";
    toast.error(message);
    refreshCaptcha();
  };

  const mutation = useLogin({ onSuccess, onError })
  const onSubmit = async (data: LoginFormData) => {
    if (parseInt(data.captcha) !== captcha.answer) {
      setError("captcha", {
        type: "manual",
        message: "Captcha is incorrect",
      });
      return;
    };
    mutation.mutate(data)
  };

  useEffect(() => {
    refreshCaptcha();
  }, []);
  useEffect(() => {
    if (auth.isLoggedIn) {
      router.push('/');
      setTimeout(() => window.location.reload(), 1500)
    }
  }, [auth])
  return (
    <div className="flex min-h-screen  justify-center text-white px-4 my-[20px]">
      <div className="w-full max-w-[600px]  rounded-lg  py-6 px-3">
        <h2 className="text-[24px] mb-2 font-semibold text-center text-white">Welcome Back</h2>
        <p className="text-center text-[16px] text-white font-normal mb-4">Enter your details below</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 authform">
          
          <TextInput
            label="Email Address *"
            name="email"  
            placeholder="Enter email"
            register={register}
            error={errors.email}
            authinput
          />

          {/* Password Field */}
          <div className="relative ">
            <TextInput
              label="Password *"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              register={register}
              error={errors.password}
              authinput
            />
            <span
              className="absolute top-[50%] right-3 -translate-1/2 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Captcha Field */}
          <div>
            <label className="block text-sm font-medium text-white mb-1 flex outerlable ">
              Solve CAPTCHA: <strong className="pl-1">{captcha.question}</strong>
              <button
                type="button"
                className="ml-5 text-xs text-blue-600 hover:underline "
                onClick={refreshCaptcha}
              >
                <LuRefreshCcw className="text-lg ml-1 cursor-pointer text-white" />
              </button>
            </label>
            <TextInput
              label=""
              name="captcha"
              placeholder="Enter captcha"
              register={register}
              error={errors.captcha}
            />
          </div>

          <Button text='Login' type="submit" className="w-full font-normal py-[15px] px-[10px]" isLoading={mutation?.isPending} />
        </form>

        {/* Forgot password link */}
        <div className="text-center mt-4">
          <Link href="/forget" className="text-sm text-white underline">
            Forgot your password?
          </Link>
        </div>

        {/* Signup CTA box */}
        <div className="mt-16  text-center rounded-lg p-6 bg-[#d6dfeb]">
          <p className="text-sm text-black font-medium mb-4">Don&apos;t have an account?</p>
          <Link
            href="/register"
            className="bg-blue-700 p-3 rounded-lg text-white font-medium text-[12px] hover:underline"
          >
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}
