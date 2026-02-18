"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import TextInput from "../ui/common/input/TextInput";
import Button from "../ui/common/input/Button";
import ColumnDiv from "../ui/ColumnDiv";
import { generateCaptcha } from "@/utils";
import { registerBasic } from "@/services/authService";
import toast from "react-hot-toast";
import { LuRefreshCcw } from "react-icons/lu";
import { ToasMessageModal } from "../ui/common/Modal";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

const validationSchema = z.object({
  email: z.string().email("Invalid email address"),
  sponsorCode: z.string().min(6, "Sponsor code is required"),
  captcha: z.string().min(1, "Captcha is required"),
});



type RegisterFormData = z.infer<typeof validationSchema>;

export default function RegisterBasicForm({
  sponsorCode,
  isReadOnly,
}: {
  sponsorCode: string;
  isReadOnly: boolean;
}) {
  const [showModal, setShowModal] = useState(false);
  const [captcha, setCaptcha] = useState({ question: "", answer: 0 });
  const [loader, setLoader] = useState(false);

    const { executeRecaptcha } = useGoogleReCaptcha();


  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
    setValue,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(validationSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {

      if (!executeRecaptcha) {
    toast.error("reCAPTCHA not ready");
    return;
  }

    // ✅ v3 token generate
  const recaptchaToken = await executeRecaptcha("register_basic");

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
      setLoader(true);
      const payload = {
        ...data,
        recaptchaToken,
      };

      const result = await registerBasic(payload);

      if (result) {
        toast.success(result.message || "Registration successful");
      }
      reset();
      refreshCaptcha();
      setLoader(false);
      setShowModal(true);
    } catch (err: any) {
      const message =
        err?.response?.data?.message || err?.message || "Registration failed";
      toast.error(message);
      setLoader(false);
    }
  };

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
  };

  useEffect(() => {
    refreshCaptcha();

    // Auto-fill sponsorCode if provided
    if (sponsorCode && isReadOnly) {
      setValue("sponsorCode", sponsorCode);
    }
  }, [sponsorCode, isReadOnly, setValue]);

  return (
    <div className="flex min-h-full w-full justify-center px-[27px]">
      <div className="flex w-full flex-col items-center">
        <div className="formwrapper py-7 md:max-w-[576px] max-w-[400px] w-full">
          <div className="text-center text-white my-4">
            <h3 className="text-2xl font-semibold mb-2">
              Welcome to Mermaid Treasure Hunt
            </h3>
            <span>Enter your email below</span>
          </div>
          <form className="mx-auto" onSubmit={handleSubmit(onSubmit)}>
            <ColumnDiv>
              <TextInput
                label="Email"
                name="email"
                placeholder="Enter email"
                register={register}
                error={errors.email}
                authinput
              />
            </ColumnDiv>
            <ColumnDiv>
              <TextInput
                label="Sponsor Code"
                name="sponsorCode"
                placeholder="Enter sponsor code"
                register={register}
                error={errors.sponsorCode}
                authinput
                readOnly={isReadOnly} // 👈 this makes it read-only
              />
            </ColumnDiv>
            <ColumnDiv className="mb-4">
              <div className="flex items-center mb-1">
                <span className="font-medium text-sm text-white">
                  Solve Captcha: <strong>{captcha.question}</strong>
                </span>
                <button
                  type="button"
                  className="text-xs text-white hover:underline ml-5"
                  onClick={refreshCaptcha}
                >
                  <LuRefreshCcw className="text-lg ml-1 cursor-pointer text-white" />
                </button>
              </div>
              <TextInput
                label="Captcha"
                name="captcha"
                placeholder="Enter captcha"
                register={register}
                error={errors.captcha}
              />
            </ColumnDiv>

            <Button
              text={"Register"}
              btnStyle="btn-normal"
              type="submit"
              className="w-full font-normal"
              isLoading={loader}
            />
          </form>
        </div>
      </div>
      <ToasMessageModal
        isOpen={showModal}
        type="success"
        onClose={() => setShowModal(!showModal)}
      />
    </div>
  );
}
