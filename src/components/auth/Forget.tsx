"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import TextInput from "../ui/common/input/TextInput";
import Button from "../ui/common/input/Button";
import ColumnDiv from "../ui/ColumnDiv";
import toast from "react-hot-toast";
import { LuRefreshCcw } from "react-icons/lu";
// import Link from "next/link";
import { forgetPassword } from "@/services/authService";
import { generateCaptcha } from "@/utils";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";



// Zod schema for form validation
const validationSchema = z.object({
  email: z.string().email("Invalid email address"),
  captcha: z.string().min(1, "Captcha is required"),
});

type RegisterFormData = z.infer<typeof validationSchema>;

export default function ForgetForm() {
  const [captcha, setCaptcha] = useState({ question: "", answer: 0 });
  const [isLoading, setIsloading] = useState(false);
      const { executeRecaptcha } = useGoogleReCaptcha();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(validationSchema),
  });

  const refreshCaptcha = () => {
    const capchaData = generateCaptcha();
    setCaptcha(capchaData);
  };

  const onSubmit = async (data: RegisterFormData) => {
          if (!executeRecaptcha) {
        toast.error("reCAPTCHA not ready");
        return;
      }
    
        // ✅ v3 token generate
      const recaptchaToken = await executeRecaptcha("forgot_password");
    
      if (!recaptchaToken) {
        toast.error("reCAPTCHA verification failed");
        return;
      }
    

    if (parseInt(data.captcha) !== captcha.answer) {
      setError("captcha", {
        type: "manual",
        message: "Captcha is incorrect",
      });
      return;
    }

    try {
      setIsloading(true);
      const payload = {
        ...data,
        recaptchaToken,
      };

      const result = await forgetPassword(payload);
      if (result) {
        toast.success(result.message || "Reset Email");
      }
      reset();
      refreshCaptcha();
      setIsloading(false);
    } catch (err: any) {
      const message =
        err?.response?.data?.message || err?.message || "Registration failed";
      toast.error(message);
      refreshCaptcha();
      setIsloading(false)
    }
  };
  useEffect(() => {
    refreshCaptcha()
  }, []);
  return (
    <div className="flex min-h-full w-full justify-center px-8">
      <div className="flex w-full flex-col items-center mt-16">
        <div className="formwrapper py-7 md:max-w-[576px] max-w-[400px] w-full">
      <h2 className="text-2xl mb-3 font-medium text-center text-white">Forgot Password</h2>
          <form
            className="  mx-auto authform"
            onSubmit={handleSubmit(onSubmit)}
          >
            <ColumnDiv>
              <TextInput
                className="text-white"
                label="Email"
                name="email"
                placeholder="Enter email"
                register={register}
                error={errors.email}
                authinput
              />
            </ColumnDiv>

            <ColumnDiv className="mb-4">
              <div className="flex items-center  mb-1">
                <span className="font-medium text-sm text-white">
                  Solve Captcha: <strong>{captcha.question}</strong>
                </span>
                <button
                  type="button"
                  className="text-xs text-white hover:underline ml-5"
                  onClick={refreshCaptcha}
                >
                  <LuRefreshCcw className="text-lg ml-1 cursor-pointer " />
                </button>
              </div>
              <TextInput
                className="text-white"
                label="Captcha"
                name="captcha"
                placeholder="Enter captcha"
                register={register}
                error={errors.captcha}
              />
            </ColumnDiv>

            <Button text={"Send Reset Link"} btnStyle="btn-normal" type="submit" className="w-full font-normal" isLoading={isLoading} />
          </form>
          {/* <div className="mt-16 bg-[#d6dfeb] text-center rounded-lg p-6">
          <p className="text-[#231c47] font-semibold mb-2">Don&apos;t have an account?</p>
          <Link
            href="/register"
            className="text-blue-700 font-medium text-sm hover:underline"
          >
            Get Started
          </Link>
        </div> */}
        </div>
      </div>
    </div>
  );
}
