"use client";
import React, { useState } from 'react'
import Link from 'next/link';
import { MTHT_CONTRACT_ADDRESS } from "@/libs/api/const";
import HomeLayout from '@/components/layouts/HomeLayout';
import { FaCopy } from 'react-icons/fa6';
import toast from 'react-hot-toast';

export default function page() {


  return (
    <>
      <HomeLayout>

        <div className='pointer-events-none' id="surface"></div>
        <div className='pointer-events-none' id="caustics"></div>
        <div className='pointer-events-none' id="bg"></div>
        <div className='pointer-events-none' id="sun">
          <div className='pointer-events-none' id="sun_layer1"></div>
          <div className='pointer-events-none' id="sun_layer2"></div>
          <div className='pointer-events-none' id="sun_layer3"></div>
        </div>

        {/* <Countdown /> */}
        <div className="tokendetail border-0 md:px-0 px-2 text-center max-w-[621px] mx-auto relative z-10 pt-2 ">
          <Link href="/">
            <img
              src="/images/mtht.webp"
              alt="MTHT Logo"
              className="w-1/2 max-w-[300px] mx-auto"
            />
          </Link>

          <h1 className="text-[100px]   text-white font-black mt-4 leading-[.79] font-nunito">MTHT</h1>
          <h2 className="text-[40px] font-bold leading-[1.6] uppercase text-white font-nunito">Token Listing</h2>

          {/* Countdown section (commented out) */}
          {/* Add countdown logic here if needed */}

          <div className="relative  pb-8 pt-1 mb-3 font-asap bg-[linear-gradient(90deg,_rgba(79,128,164,0.17)_0%,_rgba(148,182,207,0.15)_99%)] text-white rounded-md mt-1.5 text-left max-w-2xl mx-auto">
            <div className="md:text-[15px] text-[12px] font-asap  mx-[15px] ">
              <div className='flex items-center gap-1.5 px-2.5 py-[7px] border-b border-[#0aa5ff70]/40 my-1.5'>
                <div className="font-light capitalize">Name</div>
                <div>: Mermaid Treasure Hunt Token</div>
              </div>

              <div className='flex items-center gap-1.5 px-2.5 py-[7px] border-b border-[#0aa5ff70]/40 my-1.5'>

                <div className="font-light capitalize">Ticker Name</div>
                <div>: MTHT</div>
              </div>
              <div className='flex items-center gap-1.5 px-2.5 py-[7px] border-b border-[#0aa5ff70]/40 my-1.5'>

                <div className="font-light capitalize">Total Supply</div>
                <div>: 5 Billion</div>
              </div>
              <div className='flex items-center gap-1.5 px-2.5 py-[7px] border-b border-[#0aa5ff70]/40 my-1.5'>

                <div className="font-light capitalize">Chain</div>
                <div>: BEP20</div>
              </div>
              <div className='flex items-center gap-1.5 px-2.5 py-[7px] border-b border-[#0aa5ff70]/40 my-1.5'>

                <div className="font-light capitalize">Decimal</div>
                <div>: 18</div>
              </div>
              <div className='flex items-center gap-1.5 px-2.5 py-[7px] my-1.5'>

                <div className="font-light capitalize">Blockchain</div>
                <div>: Binance Smart Chain</div>
              </div>
              {/* <div className='flex items-center gap-1.5 px-2.5 py-[7px]'>

                <div className="font-light capitalize">CONTRACT ADDRESS</div>
                <div className="col-span-1 sm:col-span-1 break-all">
                  :  0xc968f1c545F2714C3140208E1E0Adbf1958F2ff7
                </div>
              </div> */}
            </div>

            <div className='mt-10 mb0xc968f1c545F2714C3140208E1E0Adbf1958F2ff7-5'>
              <div className='bg-[#0099ff3a] max-w-[85%] mx-auto relative py-4 pb-3 rounded-md text-center'>

                <div className="font-normal capitalize absolute left-1/2 top-0 -translate-1/2 bg-white px-6 py-1 rounded-md text-blue-950 md:text-[14px] text-[12px]">Contract Address</div>
                <div className="col-span-1 sm:col-span-1 break-all mt-2 md:text-[14px] text-[12px] md:w-full w-1/2 mx-auto">
                  {MTHT_CONTRACT_ADDRESS}
                  <button onClick={() => {
                    navigator.clipboard.writeText( MTHT_CONTRACT_ADDRESS || '');
                    toast.success("Copied to clipboard!");
                  }} title="Copy" className="text-white flex items-center hover:text-white/80  cursor-pointer transition absolute right-2 top-4/10">
                    <FaCopy size={20} />
                    {/* {copied && <span className="text-green-500 text-[10px]">Copied!</span>} */}
                  </button>
                </div>
              </div>
            </div>



          </div>
          <div className="grid grid-cols-4 gap-1 mx-[4px]  justify-center md:justify-center md:mb-3.5 mb-7.5">
            <Link
              href="https://bscscan.com/token/0xc968f1c545f2714c3140208e1e0adbf1958f2ff7"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black/80  md:text-[15px] text-[10px] py-[4px]  rounded hover:bg-blue-700 md:flex-[unset] flex-[1_0_50%] text-center"
            >
              BscScan
            </Link>
            <Link
              href="https://www.dextools.io/app/en/bnb/pair-explorer/0x7d39987cb5192589ce6daf9f581a589b9c6243d7"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black/80  md:text-[15px] text-[10px] py-[4px]  rounded hover:bg-blue-700 md:flex-[unset] flex-[1_0_50%] text-center"
            >
              DEXTools
            </Link>
            <Link
              href="https://pancakeswap.finance/swap?inputCurrency=0x55d398326f99059fF775485246999027B3197955&outputCurrency=0xc968f1c545F2714C3140208E1E0Adbf1958F2ff7"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black/80  md:text-[15px] text-[10px] py-[4px]  rounded hover:bg-blue-700 md:flex-[unset] flex-[1_0_50%] text-center"
            >
              PancakeSwap
            </Link>
            <Link
              href="https://dexscreener.com/bsc/0x7d39987cb5192589ce6daf9f581a589b9c6243d7"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black/80  md:text-[15px] text-[10px] py-[4px]  rounded hover:bg-blue-700 md:flex-[unset] flex-[1_0_50%] text-center"
            >
              DexScreener
            </Link>
          </div>


          <h4 className="md:text-[20px] text-[16px] text-white md:mt-[12px]  font-semibold  ">
            Be part of the next big<br />leap in decentralized finance
          </h4>


        </div>
      </HomeLayout>


    </>
  )
}
