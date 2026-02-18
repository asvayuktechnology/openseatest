"use client";

import React from "react";
import Image from "next/image";
import HomeLayout from "@/components/layouts/HomeLayout";

export default function Dashboard() {

    const today = new Date();

    const day = today.getDate();
    const month = today.toLocaleString('default', { month: 'short' }).toUpperCase(); // e.g., JUL
    const year = today.getFullYear();
    return (
        <HomeLayout>

            <div className=" py-6 px-4 flex justify-center items-center">
                <div className="max-w-[500px] w-full bg-[#e9f2f5] rounded-xl shadow-lg overflow-hidden">
                    {/* Header */}
                    <div className="bg-[#2e3192] text-white px-6 py-4 flex justify-between items-center">
                        <div className="text-xl font-bold"><img width={"250px"} src={"/images/osclogo.png"} /></div>
                        <div className="flex gap-2 items-center relative">
                            <Image
                                src="/images/mthtimg.png" // Replace with actual MTHT logo path
                                alt="MTHT"
                                width={100}
                                height={50}
                            />
                            <div className="text-xs font-semibold absolute -right-2 top-16 bg-[#3f44bf] px-1.5 py-1.5 rounded text-center text-white">
                                <div className="text-4xl font-bold leading-7">
                                    {day}
                                </div>
                                <div className="text-sm font-bold leading-4">
                                    {month}
                                </div>
                                <div className="text-sm font-bold leading-[0.875rem]"> {/* 14px */}
                                    {year}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* User Info */}
                    <div className="flex  gap-4 items-center py-10 px-6 border-b-slate-200 border-b mx-8">
                        <div className="w-30 h-30 rounded-full bg-gray-300" >
                            <Image src="/images/userimg.png" alt="" height={200} width={200} className="" />
                        </div>
                        <div>

                            <div className="mt-2 text-2xl font-bold text-[#3f44bf]">Mijo Joy</div>
                            <div className="text-sm text-gray-500">***@gmail.com</div>
                            <div className="rank w-[200px]  flex items-center justify-end gap-x-1 max-w-[275px] mx-auto bg-[#5685bc] px-4 py-3 my-4 rounded-full relative">
                                <div className="badgeicon absolute -top-2.5 left-[10px] w-[65px] h-[65px]  text-center">
                                    <Image src="/images/rankbadge.png" alt="" height={200} width={200} className="" />
                                </div>
                                <div className="ranktext  text-end text-[#d4e0ee] font-bold px-1">
                                    Ambassedor
                                </div>
                            </div>
                        </div>
                    </div>



                    {/* Total Assets */}
                    <div className="text-center py-4 px-6">
                        <div className="text-slate-800 text-md font-semibold">Total Assets (USDT)</div>
                        <div className="text-3xl font-bold text-[#0d0f66]">12,82,564 <span className="text-xs"> MTHT </span></div>
                        <div className="text-md font-bold text-slate-500">$85,394.56</div>
                    </div>

                    {/* Staking + Affiliate */}
                    <div className="px-6 grid grid-cols-1 gap-4">
                        <div className="rounded-xl relative overflow-hidden bg-[#1945a0] p-4 pb-0 bg-no-repeat bg-center text-white"
                            style={{ backgroundSize: "115%", backgroundPosition: "8rem -8rem" }} >
                            <img src={'/images/logo-dull.svg'} alt="" className="absolute -right-[160px] -top-[100px] w-[465px]" />
                            <div className="flex justify-between items-start">
                                <div className="text-lg font-semibold">
                                    <div className="text-[10px] text-slate-300">
                                        Today
                                    </div>
                                    <div className="text-2xl mb-4">
                                        3214.65 <span className="text-xs"> MTHT </span>
                                    </div>
                                </div>
                                <div className="bg-[#17a5cc] rounded-full px-3 py-1 text-xs">Staking</div>
                            </div>
                            <div className="flex justify-between ">

                                <div className="text-xs mt-2 text-center w-1/2 first:border-r first:border-slate-500 pb-3">
                                    <div className="text-sm text-slate-300 font-semibold">
                                        Last 30 Days
                                    </div>
                                    <div className="text-lg text-[#c6d0e3] font-semibold ">

                                        356214.98 <span className="text-xs"> MTHT </span>
                                    </div>
                                </div>
                                <div className="text-xs mt-2 text-center w-1/2 pb-3">
                                    <div className="text-sm text-slate-300 font-semibold">
                                        All Time
                                    </div>
                                    <div className="text-lg text-[#c6d0e3] font-semibold">

                                        862214.12 <span className="text-xs"> MTHT </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="rounded-xl p-4 pb-0 text-white bg-no-repeat bg-center relative overflow-hidden"
                            style={{
                                backgroundImage: `linear-gradient(135deg, #3b2fb9, #052f83), url('/images/logo-dull.svg')`,
                                backgroundSize: '100%',
                                backgroundRepeat: 'no-repeat',
                            }}
                        >
                            <img src={'/images/logo-dull.svg'} alt="" className="absolute -right-[160px] -top-[100px] w-[465px]" />
                            <div className="flex justify-between items-start">

                                <div className="text-lg font-semibold">
                                    <div className="text-[10px] text-slate-300">
                                        Today
                                    </div>
                                    <div className="text-2xl mb-4">

                                        3214.65 <span className="text-xs"> MTHT </span>
                                    </div>
                                </div>
                                <div className="bg-[#17a5cc] rounded-full px-3 py-1 text-xs">Affiliate</div>
                            </div>
                            <div className="flex justify-between ">

                                <div className="text-xs mt-2 text-center w-1/2 first:border-r first:border-slate-500 pb-3">
                                    <div className="text-sm text-slate-300 font-semibold">
                                        Last 30 Days
                                    </div>
                                    <div className="text-lg text-[#c6d0e3] font-semibold ">

                                        356214.98 <span className="text-xs"> MTHT </span>
                                    </div>
                                </div>
                                <div className="text-xs mt-2 text-center w-1/2 pb-3">
                                    <div className="text-sm text-slate-300 font-semibold">
                                        All Time
                                    </div>
                                    <div className="text-lg text-[#c6d0e3] font-semibold">

                                        862214.12 <span className="text-xs"> MTHT </span>
                                    </div>
                                </div>
                            </div>
                        </div>


                    </div>

                    {/* Footer Stats */}
                    <div className="px-6 py-4 grid grid-cols-5 gap-4">
                        <div className="text-center bg-[#4671b3] col-span-2 rounded-2xl py-5">
                            <div className="text-sm font-bold text-slate-300">Total Community</div>
                            <div className="text-2xl font-semibold text-white">38</div>
                        </div>
                        <div className="text-center bg-[#4671b3] col-span-3 rounded-2xl py-5">
                            <div className="text-sm font-bold text-slate-300">Total Holdings</div>
                            <div className="text-2xl font-semibold text-white">35535.22 <span className="text-xs"> MTHT </span></div>
                        </div>
                    </div>
                </div>
            </div>
        </HomeLayout>
    );
}
