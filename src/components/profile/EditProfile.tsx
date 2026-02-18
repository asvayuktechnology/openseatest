"use client"
import React, { useRef, useState } from 'react';
import TextInput from '../ui/common/input/TextInput';
import Button from '../ui/common/input/Button';
import PageTitle from '../ui/common/pagetitle/PageTitle';
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendProfileUpdateOtp, updateCustomerProfile } from "@/services/customerService";
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useFetchAuthprofile } from '@/services/authService';
import Loader from '../ui/common/Loader';
import moment from 'moment';
import ResendOtpButton from '../ui/common/input/OtpSendButton';
import { FaCopy, FaPaste } from 'react-icons/fa6';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import ImageCropper from '../ImageCropper';
import Image from 'next/image';
import Avatar from '../ui/common/Avtar';
import { UPLOAD_PATH_URL, UPLOAD_URL } from '@/libs/api/const';


const validationSchema = z.object({
  firstname: z.string().min(1, 'First name is required.'),
  lastname: z.string().min(1, 'Last name is required.'),
  emailAddress: z.string().email('Invalid email.').optional(),
  phone: z.string().min(10, 'Phone number is required.'), // simplified for intl
  dateOfBirth: z.string().min(1, 'Date of birth is required.'),
  walletaddress: z.string().min(1, 'Wallet address is required.'),
  otp: z.string().length(6, 'OTP must be 6 digits.'),
  profileimage:z.string(),
});

type FormData = z.infer<typeof validationSchema>;

const EditForm = ({ defaultValues }: { defaultValues: FormData }) => {
  const router = useRouter();
  const [otpSendStatus, setOtpSendStatus] = useState(false);
  const [btnLoader, setBtnLoader] = useState({ otp: false, formSubmit: false });

    // 🖼️ Image states
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [showCropper, setShowCropper] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
const triggerFileInput = () => {  fileInputRef.current?.click(); };

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(validationSchema),
    defaultValues,
  });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImage(reader.result as string);
      setShowCropper(true);
    };
    reader.readAsDataURL(file);
  };

  const sendOtp = async () => {
    try {
      setBtnLoader(prev => ({ ...prev, otp: true }));
      await sendProfileUpdateOtp();
      toast.success('OTP sent to your email.');
      setOtpSendStatus(true);
    } catch {
      toast.error('Failed to send OTP.');
    } finally {
      setBtnLoader(prev => ({ ...prev, otp: false }));
    }
  };

  const onSubmit = async (data: FormData) => {

    try {
      setBtnLoader(prev => ({ ...prev, formSubmit: true }));
          const formData = new FormData();

    // Append form fields
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });


        if (profileImage?.startsWith('data:image')) {
      const blob = await fetch(profileImage).then(res => res.blob());
      formData.append('profileImage', blob, 'profile.jpg');
    }
    console.log('dasd', data)
        console.log('formData', formData)


      await updateCustomerProfile(formData);
      toast.success('Profile updated!');
      reset();
      router.push('/user/profile');
    } catch (err: any) {
      const message = err?.response?.data?.message ?? "Failed to update profile.";
      toast.error(message);
    } finally {
      setBtnLoader(prev => ({ ...prev, formSubmit: false }));
    }
  };

  return (
    <div className="flex min-h-full w-full justify-center px-4">
      <div className="flex w-full flex-col items-center">
        <div className="formwrapper py-7 w-full">
          <PageTitle title="Edit Profile" />
          <form onSubmit={handleSubmit(onSubmit)} className="mx-auto">

            {/* 🖼️ Profile Image Upload */}
            <div className="mb-4">
               {(profileImage || defaultValues.profileimage) ? (
                <Image
                  src={profileImage || `${UPLOAD_PATH_URL}${defaultValues.profileimage}`}
                  alt="Profile Preview"
                  width={100}
                  height={100}
                  className="rounded-full object-cover mb-2 cursor-pointer"
                  onClick={triggerFileInput}
                />
              ) : (
                <div className="w-[100px] h-[100px] mb-2 cursor-pointer" onClick={triggerFileInput}>
                  {/* 👇 Replace with your Avatar component */}
                  <Avatar image={defaultValues.profileimage} size={100} />
                </div>
              )}
                          
              <input type="file" ref={fileInputRef} accept="image/*" onChange={handleImageChange} className='hidden'/>
            </div>
            {showCropper && selectedImage && (
              <ImageCropper
                image={selectedImage}
                onCancel={() => setShowCropper(false)}
                onCropComplete={(cropped) => {
                  setProfileImage(cropped);
                  setShowCropper(false);
                }}
              />
            )}

            <TextInput
              label="First Name"
              name="firstname"
              placeholder="Enter first name"
              register={register}
              error={errors.firstname}
            />
            <TextInput
              label="Last Name"
              name="lastname"
              placeholder="Enter last name"
              register={register}
              error={errors.lastname}
            />

            {/* Phone with country code */}
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <PhoneInput
                  {...field}
                  country="in"
                  onChange={field.onChange}
                  inputClass="countrycodeinput !w-full !py-7  !pl-12 !pr-2 "
                  containerClass="!w-full"
                  placeholder="Enter phone number"
                />
              )}
            />
            {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}

            <div className="relative mt-4">
<FaPaste
  className="absolute text-[18px] right-4 z-10 top-1/2 text-white cursor-pointer"
  onClick={async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setValue('walletaddress', clipboardText);
      toast.success('Pasted from clipboard!');
    } catch (error) {
      toast.error('Failed to read clipboard.');
      console.error(error);
    }
  }}
/>
              {/* <TextInput
                label="Wallet Address"
                name="walletaddress"
                placeholder="Enter wallet address"
                register={register}
                error={errors.walletaddress}
              /> */}
            </div>

            <TextInput
              label="DOB"
              type="date"
              name="dateOfBirth"
              placeholder="Enter date of birth"
              register={register}
              error={errors.dateOfBirth}
            />

            {otpSendStatus && (
              <TextInput
                label="OTP"
                name="otp"
                type="number"
                placeholder="Enter OTP"
                register={register}
                error={errors.otp}
              />
            )}

            {otpSendStatus && (
              <Button
                text="Update"
                btnStyle="btn-normal"
                type="submit"
                className="w-full"
                isLoading={btnLoader.formSubmit}
              />
            )}

            <ResendOtpButton onResend={sendOtp} isLoading={btnLoader.otp} />
          </form>
        </div>
      </div>
    </div>
  );
};

const EditProfile = () => {
  const { data, isLoading } = useFetchAuthprofile();

  return isLoading ? (
    <Loader />
  ) : (
    <EditForm
      defaultValues={{
        firstname: data?.data?.firstName || '',
        lastname: data?.data?.lastName || '',
        emailAddress: data?.data?.emailAddress || '',
        phone: data?.data?.phoneNumber || '',
        dateOfBirth: moment(data?.data?.dateOfBirth).format('YYYY-MM-DD') || '',
        walletaddress: data?.data?.walletAddress || '',
        profileimage: data?.data?.profileimage || '',

        otp: '',
      }}
    />
  );
};

export default EditProfile;
