'use client';

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useRef, useState } from 'react';
import PageTitle from '../ui/common/pagetitle/PageTitle';
import { FaCopy, FaShareAlt, FaSlackHash } from 'react-icons/fa';
import { copyToClipboard } from '@/utils';
import { WALLET_ADDRESS, QR_CODE_URL, WALLET_SHARE_LINK, SET_AMOUNT_LINK, MTHT_CONTRACT_ADDRESS } from "@/libs/api/const";
import Image from 'next/image';
import FileInput from '../ui/common/input/FileInput';
import Button from '../ui/common/input/Button';
import toast from "react-hot-toast";
import { useFetchCustomerWallet, useUploadScreenshot } from "@/services/customerService";
import { AiFillExclamationCircle } from "react-icons/ai";
import { IoIosCopy, IoMdInformationCircle } from "react-icons/io";
import Link from "next/link";


const validationSchema = z.object({
  screenshot: z
    .custom<FileList>((val) => val instanceof FileList, {
      message: "File is required",
    })
    .refine((files) => files.length > 0, {
      message: "File is required",
    })
    .refine((files) => {
      const file = files[0];
      return ['image/png', 'image/jpg', 'image/jpeg'].includes(file.type);
    }, {
      message: "Only PNG, JPG, and JPEG files are allowed",
    }),
});

type UploadFormData = z.infer<typeof validationSchema>;

const Deposit = () => {
  const [resetKey, setResetKey] = useState(0);
  const { data: wallet, isLoading: isLoadingWallet, refetch: refetchWallet } = useFetchCustomerWallet();
  const { mutateAsync: uploadScreenshot } = useUploadScreenshot(); // use mutateAsync for async/await
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm<UploadFormData>({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      screenshot: undefined,
    },
  })

  const onSubmit = async (data: UploadFormData) => {
    const files = data.screenshot;
    if (!files || files.length === 0) {
      toast.error("No file selected");
      return;
    }

    const file = files[0];
    const formData = new FormData();
    formData.append("screenshot", file);

    try {
      const result = await uploadScreenshot(formData);
      toast.success(result.message || "Upload successful");
      reset(); // call your form reset function
      setResetKey(prev => prev + 1);
    } catch (err: any) {
      const message = err?.response?.data?.message || err?.message || "Upload failed";
      toast.error(message);
    }
  };

  // const handleShare = (e: React.MouseEvent, link?: string) => {
  //   e.preventDefault();

  //   // Get the URL to share (current page URL or provided link)
  //   const urlToShare = link || (typeof window !== 'undefined' ? window.location.href : '');

  //   // Create WhatsApp share URL
  //   const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(urlToShare)}`;

  //   // For mobile devices - try Web Share API first
  //   if (typeof navigator !== 'undefined' && navigator.share) {
  //     navigator.share({
  //       title: 'Check this out',
  //       text: 'Thought you might like this:',
  //       url: urlToShare,
  //     }).catch(() => {
  //       // Fallback to WhatsApp URL if Web Share fails
  //       window.open(whatsappUrl, '_blank');
  //     });
  //   } else {
  //     // For desktop browsers - direct WhatsApp link
  //     window.open(whatsappUrl, '_blank');
  //   }
  // };

  const handleShare = (e: React.MouseEvent, link?: string) => {
  e.preventDefault();

  // Use the provided link or fallback to current URL
  const urlToOpen = link || (typeof window !== 'undefined' ? window.location.href : '');

  // Open the URL in a new tab
  if (urlToOpen) {
    window.open(urlToOpen, '_blank');
  }
};
  useEffect(() => {
    refetchWallet();

  }, [])

  const spanRef = useRef<HTMLSpanElement>(null);

  const handleCopy = async () => {
    const text = spanRef.current?.textContent;
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard!");
    } catch {
      toast.error("Failed to copy!");
    }
  };
  return (
    <div className="container mx-auto mt-8 px-4">
      {/* <PageTitle title="Deposit" /> */}
      <div className="grid gap-x-8">
        {/* Left Panel */}
        <div className="text-slate-200 p-6 rounded-md">
          <h2 className=" text-2xl font-semibold mb-4">Deposit </h2>
          <div className="text-xs bg-orange-100 p-4 rounded-md text-black flex items-start gap-2">
            <IoMdInformationCircle className="text-[16px] text-[#b88b27] sm:basis-[unset] basis-12 " />
            <span>
              Only send <strong> MERMAID TREASURE HUNT TOKEN (BEP20) </strong> assets to this address. Other assets will be lost forever.
            </span>
          </div>
          <div className="text-slate-200 py-6 rounded-md ">
            <div className="flex items-center justify-center mb-6 gap-2">
              <Image
                src="/images/mtht.png"
                alt="tokenimg"
                height={20}
                width={20}
              />
              <h3 className="text-[18px] font-semibold text-center  inlnie-flex items-center">

                MTHT <span className="bg-white hover:bg-white/80 text-black text-[12px] font-normal px-2 py-0.5 rounded-full"> BEP20 </span></h3>

            </div>
            <div className="flex flex-col items-center gap-2 ">
              <Image
                src={`${QR_CODE_URL}/?data=${WALLET_ADDRESS}`}
                alt="QR Code"
                height={175}
                width={175}
                className="border border-white p-2 border-dashed bg-white rounded-lg"
              />
              <div className=" flex flex-col justify-between">

                <p className="text-center font-semibold">Wallet Address</p>
                <div className="flex items-center gap-2 mb-5">
                  <h3 className="break-all text-center text-sm max-w-[200px] mx-auto">{WALLET_ADDRESS}</h3>
                </div>

                <div className="w-full flex justify-center my-3 sm:gap-10 gap-3">
                  <div className="text-center min-w-[80px]">

                    <button
                      onClick={() => copyToClipboard(WALLET_ADDRESS ?? '')}
                      className="cursor-pointer bg-white hover:bg-white/80 p-4 rounded-[12px]"
                    >
                      <FaCopy className="text-slate-700 text-[20px]" />
                    </button>
                    <div className="text-center min-w-[80px] text-[12px] leading-[1.2] mt-1">

                      Copy
                    </div>
                  </div>
                  <div className="text-center min-w-[80px]">
                    <Link onClick={(e) => handleShare(e, WALLET_SHARE_LINK)} href={'#'} target="_blank" rel="noopener noreferrer">

                      <button

                        className="cursor-pointer bg-white hover:bg-white/80 p-4 rounded-[12px]"
                      >
                        <FaSlackHash className="text-slate-700 text-[20px]" />
                      </button>
                      <div className="text-center text-[12px] leading-[1.2] mt-1">

                       History
                      </div>
                    </Link>
                  </div>
                  <div className="text-center min-w-[80px]">
                    <Link onClick={(e) => handleShare(e, SET_AMOUNT_LINK)} href={'#'} target="_blank" rel="noopener noreferrer">
                      <button
                        className="cursor-pointer bg-white hover:bg-white/80 p-4 rounded-[12px]"
                      >
                        <FaShareAlt className="text-slate-700 text-[20px]" />
                      </button>

                      <div className="text-center text-[12px] leading-[1.2] mt-1">
                         Transactions
                      </div>
                    </Link>
                  </div>
                </div>

                <div>
                  <div className=" text-white rounded-xl max-w-md mx-auto mt-8">
                    <h2 className="text-xl font-semibold mb-4">Deposit Guide</h2>

                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <div className="bg-[#1c1c6b] text-[#afbae1] px-3.5 py-1 rounded-full text-sm font-bold mr-2">STEP 1</div>
                      </div>
                      <p className="text-[12px] bg-[#1a29f6] p-4 rounded-lg shadow-[6px_6px_6px_2px_rgba(0,0,0,.2)]">
                        Create a blockchain wallet using a trusted app such as Trust Wallet, MetaMask, or Token Pocket.
                      </p>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <div className="bg-[#1c1c6b] text-[#afbae1] px-3.5 py-1 rounded-full text-sm font-bold mr-2">STEP 2</div>
                      </div>
                      <div className="bg-[#1a29f6] p-4 rounded-lg text-sm shadow-[6px_6px_6px_2px_rgba(0,0,0,.2)]">
                        Enable the MTHT token in your wallet by adding the contract address:
                        <div className="bg-[#e6e6e6] text-[#3f469c] text-[12px] rounded-full font-bold mt-2 p-2 flex items-center justify-between break-all">
                          <span ref={spanRef}>{MTHT_CONTRACT_ADDRESS}</span>
                          <button
                            onClick={handleCopy}
                            className="ml-2 text-[#111652] hover:text-[#3f469c] cursor-pointer"
                            title="Copy"
                          >
                            <FaCopy />
                          </button>
                        </div>
                      </div>
                    </div>


                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <div className="bg-[#1c1c6b] text-[#afbae1] px-3.5 py-1 rounded-full text-sm font-bold mr-2">STEP 3</div>
                      </div>
                      <p className="text-[12px] bg-[#1a29f6] p-4 rounded-lg shadow-[6px_6px_6px_2px_rgba(0,0,0,.2)]">
                        Copy your MTHT receiving address from the wallet and save it to your OpenSeaCap profile.
                      </p>
                    </div>


                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <div className="bg-[#1c1c6b] text-[#afbae1] px-3.5 py-1 rounded-full text-sm font-bold mr-2">STEP 4</div>
                      </div>
                      <p className="text-[12px] bg-[#1a29f6] p-4 rounded-lg shadow-[6px_6px_6px_2px_rgba(0,0,0,.2)]">
                        Use this wallet only for all MTHT deposits and withdrawals.
                      </p>
                    </div>

                    <ul className="text-xs text-gray-300/70 mt-6 list-disc pl-5 space-y-1">
                      <li>Transactions made from any other wallet will be considered invalid and will not be processed.</li>
                      <li>To enable deposits and withdrawals, you must hold a minimum of 0.1 MTHT in your wallet.</li>
                    </ul>
                  </div>

                </div>

              </div>
            </div>

            {/* Upload Form */}
            {/* <form onSubmit={handleSubmit(onSubmit)} className="mt-6">
            <FileInput
              label="Please upload deposit confirmation receipt"
              name="screenshot"
              type="file"
              register={register}
              error={errors.screenshot}
              accept="image/png,image/jpg,image/jpeg"
              control={control}
              resetTrigger={resetKey}
            />

            <Button
              text="Upload Screenshot"
              type="submit"
              className="bg-[#1c1c6b] hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium text-white"
            />
          </form> */}
          </div>
        </div>

        {/* Right Panel */}

      </div>
    </div>
  );
};

export default Deposit;