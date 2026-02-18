"use client";

import React, { useEffect, useState } from "react";
import { FaArrowDown } from "react-icons/fa";
import { BsChevronBarDown, BsCurrencyExchange } from "react-icons/bs";
import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import Image from "next/image";
import { FaChevronDown, FaCircleExclamation } from "react-icons/fa6";
import { IoWalletOutline } from "react-icons/io5";
import { useFetchSwapData, useSwapCurrency } from "@/services/customerService";
import Loader from "../ui/common/Loader";
import TextInput from "../ui/common/input/TextInput";
import toast from "react-hot-toast";
import SpinnerLoader from "../ui/common/Spinner";
import TextInputSwap from "../ui/common/input/TextInputSwap";
const SwapCard = () => {
    const { data, isLoading, refetch } = useFetchSwapData();
    const [didSwap, setDidSwap] = useState(false);
    const [swapData, setSwapdata] = useState({
        from: {
            name: "USDT",
            image: "/images/usdt.png",
            chain: "Binance Smart Chain",
            convertedChainPrice: 0
        },
        to: {
            name: "MTHT",
            image: "/images/mtht.png",
            chain: "Binance Smart Chain",
            convertedChainPrice: 0
        },
        convertedPrice: 0,
        insertedPrice: 0
    });

    const handleSwapChange = () => {
        return;
        const currentSwap = swapData;
        setSwapdata(curr => ({
            ...curr,
            from: currentSwap.to,
            to: currentSwap.from
        }));
        setDidSwap(true);
    };
    const convertPrices = (current: number, type: string) => {
        let convertedPrice = 0;
        let convertedChainPrice = 0;
        // WHEN MTHT TO USDT
        if (type == 'MTHT') {
            const commissionRate = (data?.settings.usdtconversion ?? 0) / 100
            convertedPrice = (current / (data?.settings?.conversionRatio ?? 0)) - commissionRate;
            convertedChainPrice = convertedPrice * (data?.settings?.conversionRatio ?? 0);
        }
        // WHEN USDT TO MTHT
        else {
            convertedPrice = current / (data?.settings?.conversionRatio ?? 0);
            convertedChainPrice = convertedPrice * (data?.settings?.conversionRatio ?? 0);
        };
        return { convertedPrice, convertedChainPrice }
    }
    const handleInsertPriceChange = (insertedPrice: string) => {
        if (insertedPrice == '') insertedPrice = '1'
        const current = parseFloat(insertedPrice);
        if (swapData.from.name === 'MTHT') {
            const { convertedChainPrice, convertedPrice } = convertPrices(current, swapData.from.name)
            setSwapdata(curr => ({ ...curr, convertedPrice, insertedPrice: current, to: { ...swapData.to, convertedChainPrice }, from: { ...swapData.from, convertedChainPrice: (current * (data?.settings?.conversionRatio ?? 0)) } }))
        }
        else {
            const { convertedChainPrice, convertedPrice } = convertPrices(current, swapData.from.name);
            // setSwapdata(curr => ({ ...curr, convertedPrice, insertedPrice: current, to: { ...swapData.to, convertedChainPrice }, from: { ...swapData.from, convertedChainPrice: (current / (data?.settings?.conversionRatio ?? 0)) } }))
            setSwapdata(curr => ({ ...curr, convertedPrice, insertedPrice: current, to: { ...swapData.to, convertedChainPrice }, from: { ...swapData.from, convertedChainPrice: current } }))

        }
    };
    const onError = (err: any) => {
        const message = err?.response?.data?.message ?? 'Something went wrong please try again.';
        toast.error(message)
    };
    const onSuccess = () => {
        toast.success('Currency swapped successfully.')
    }
    const { mutate, isPending } = useSwapCurrency({ onError, onSuccess });

    const handleSwapCurrent = () => {
        if (swapData.insertedPrice > 0) {
       
            mutate({ Amount: swapData.insertedPrice, Type: swapData?.from.name === 'MTHT' ? 'mtht' : 'usdt' })
        }
        else {
            toast.error('Price should be greater than 0')
        }
    }
    useEffect(() => {
        refetch();
        handleInsertPriceChange(swapData.insertedPrice?.toString())
    }, [])
    useEffect(() => {
        if (didSwap) {
            handleInsertPriceChange(swapData.insertedPrice?.toString());
            setDidSwap(false);
        }
    }, [didSwap]);

        const setSelectedWalletMaxAmout = () => {
        const walletValue = Number(data?.USDTwallet) || 0; // Ensure number
        const usdtmaxDeposit = Number(walletValue.toFixed(2)); // Keep as number

        if (walletValue > 0) {
            handleInsertPriceChange(usdtmaxDeposit.toString()); // this function still expects string
            setSwapdata(curr => ({
            ...curr,
            insertedPrice: usdtmaxDeposit // ✅ number type
            }));
        }
        };

    return (
        <div className=" text-white flex items-center justify-center p-4">
            <div className=" p-6 rounded-2xl w-full">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold">Swap</h2>
                    <div className="flex gap-4">
                        {/* Network Dropdown */}
                        <div className="bg-white px-2 py-2 rounded-full text-end gap-2 content-center relative w-14">
                            <Image src={"/images/bnblogo.svg"} width={30} height={30} alt="" className="absolute left-0 top-0 " />
                            <FaChevronDown size={12} className="text-black ml-auto " />
                        </div>
                        <div className="bg-white px-2 py-2 rounded-full text-end gap-2 content-center relative w-14">
                            {/* <Image src={"/images/bnblogo.svg"} width={30} height={30} alt="" className="absolute left-0 top-0 "/> */}
                            <IoWalletOutline size={25} className="w-[31px] h-[31px] absolute -left-0.5 -top-0.5 text-black bg-[#c8c8c8] rounded-full p-1  " />
                            <FaChevronDown size={12} className="text-black ml-auto " />
                        </div>
                    </div>
                </div>

                {/* From Token */}
                <div className="relative">
                    <p className="text-white/50 text-sm">From</p>
                    <div className="bg-[#060f42] rounded-xl p-4 py-8 mb-4">
                        <div className="flex sm:flex-row flex-col  justify-between sm:items-center gap-4">
                            <div className="flex items-center gap-2">
                                <div>
                                    <Image src={swapData.from.image} alt="USDT" width={55} height={55} />
                                </div>
                                <div>

                                    <span className="text-lg font-semibold">{swapData.from.name}</span>
                                    <p className="text-xs text-white/50 mt-1.5">{swapData.from.chain}</p>
                                </div>
                            </div>
                            <div className="text-right relative">
                                <TextInputSwap
                                    placeholder=""
                                    label=""
                                    type='text'
                                    className="w-24"
                                    value={swapData.insertedPrice?.toString()}
                                    onChange={e => handleInsertPriceChange(e?.target?.value)}
                                />
                                                    <div className='text-white -mt-3 font-normal text-[12px] text-start'>
                                                        Available : <span className='font-medium'> {data?.USDTwallet.toFixed(2)} USDT </span>
                                                    </div>
                                                    <Image
                                                        src="/images/tokenicon.svg"
                                                        width={30}
                                                        height={30}
                                                        alt="Company Logo"
                                                        priority
                                                        className='absolute lg:top-[28%] top-[25px] right-12 -translate-1/2'
                                                    />
                                <p className="text-xs text-white/60 mt-1.5">=${swapData.from.convertedChainPrice?.toFixed(2)}</p>
                                <span onClick={setSelectedWalletMaxAmout} className='cursor-pointer absolute text-blue-300 right-6 lg:top-[28%] top-[25px] -translate-y-1/2' >Max</span>

                            </div>
                        </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex justify-center mb-4 absolute left-1/2 -translate-1/2 md:top-[54.5%] top-[65%] z-10" onClick={handleSwapChange}>
                        <div className="bg-[#0E1155] hover:rotate-180 transform transition-transform duration-300 p-6 rounded-full cursor-pointer">
                            {/* <FaArrowDown size={16} /> */}
                            <svg fill="none" height="30" viewBox="0 0 24 24" width="30" xmlns="http://www.w3.org/2000/svg" id="fi_7166841">
                                <path d="m8 16h-4l6 6v-20h-2zm6-11v17h2v-14h4l-6-6z" fill="rgb(255,255,255)"></path>
                            </svg>
                        </div>
                    </div>

                    {/* To Token */}
                    <p className="text-white/50 text-sm">To</p>
                    <div className="bg-[#060f42] rounded-xl p-4 py-8 mb-4">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <div>
                                    <Image src={swapData.to.image} alt="MTHT" width={55} height={55} />
                                </div>
                                <div>
                                    <span className="text-lg font-semibold">{swapData.to.name}</span>
                                    <p className="text-xs text-white/50 mt-1.5">{swapData.to.chain}</p>
                                </div>
                            </div>
                            <div className="text-right">
                               <p className="text-lg font-bold">
                                {isNaN(swapData.convertedPrice) ? "0" : swapData.convertedPrice.toFixed(2)}
                                </p>
                                <p className="text-xs text-white/60 mt-1.5">
                                =${isNaN(swapData.to.convertedChainPrice) 
                                    ? "0" 
                                    : swapData.to.convertedChainPrice.toFixed(2)}
                                </p>                            </div>
                        </div>
                    </div>
                </div>

                {/* Info Warning */}
                <div className="bg-[#3b4162] text-white/60 text-xs rounded-xl px-6 py-5 mb-4 flex gap-2 sm:items-center items-start">
                    <FaCircleExclamation size={30} className="text-white/60 w-10" />  Live price feed is fetched directly from the blockchain network in real-time. Proceed with caution.
                </div>

                {/* Swap Button */}
                <button onClick={handleSwapCurrent} disabled={isPending} className="w-full bg-[#3D5AFE] text-white font-semibold py-4 text-base rounded-lg hover:bg-blue-600 transition cursor-pointer">
                    {isPending ? <SpinnerLoader /> : 'Swap'}
                </button>

                {/* Footer Info */}
                <div className="mt-6 text-sm text-white/70 space-y-1">
                    {
                        isLoading ? (
                            <Loader />
                        ) : (
                            <>
                                {/* <p className="mb-3 text-white/60">Rate <span className="float-right ">1 USDT = {data?.settings?.conversionRatio ?? ''} MTHT</span></p> */}

                                <p className="mb-3 text-white/60">Rate <span className="float-right ">1 MTHT = {data?.settings?.conversionRatio ?? ''} USDT</span></p>
                                <div className="mb-3 text-white/60 flex items-center">
                                    Trading Fee
                                    <div className="ml-auto ">
                                        <span className={`${swapData?.from.name == 'MTHT' ? '' : 'line-through'} ml-2`}>{swapData?.from.name == 'MTHT' ? data?.settings?.usdtconversion : '0.00'} %</span>
                                        {swapData?.from.name == 'MTHT' ? null : (<span className="bg-cyan-500 text-white px-2.5 py-1 ml-2 text-xs rounded-full">Free</span>)}
                                    </div>
                                </div>
                                <p className="mb-3 text-white/60">Min. Received <span className="float-right ">{data?.settings?.conversionRatio ?? ''} MTHT</span></p>
                                <p className="mb-3 text-white/60">Route <span className="float-right ">USDT › MTHT</span></p>
                                <p className="mb-3 text-white/60">Price Impact <span className="float-right ">0.01%</span></p>
                            </>
                        )
                    }
                </div>
            </div>
        </div>
    );
};

export default SwapCard;
