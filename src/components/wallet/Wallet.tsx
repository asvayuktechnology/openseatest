'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import PageTitle from '../ui/common/pagetitle/PageTitle'
import WalletCard from '../cards/WalletCard'
import Deposit from '../deposit/Deposit'
import Withdrawl from '../withdrawl/Withdrawl'
import { useFetchCustomerWallet } from '@/services/customerService'
import Link from 'next/link'
import { FaRegEye, FaEyeSlash } from 'react-icons/fa'
import depositimg from "../../../public/images/deposit.svg"
import withdrawimg from "../../../public/images/withdraw.svg"
import transferimg from "../../../public/images/transfer.svg"
import tokeniconimg from "../../../public/images/tokenicon.svg"
import walletcardbg from "../../../public/images/walletcardbg.webp"
// import ParticlesBackground from '../ui/common/ParticlesBackground';
import Loader from '../ui/common/Loader';
import { fetchTxnCustomerLive, fetchTxnUsdtCustomerLive } from "@/services/TransactionService";
import { GoEye, GoEyeClosed } from 'react-icons/go'

const tabData = [
  {
    label: Deposit,
    content: <Deposit />,
  },
  {
    label: 'Withdrawl',
    content: <Withdrawl />,
  },
];
export default function Wallet() {
  const [hideMainBalance, setSsetHideMainBalance] = useState(false)
  const { data: wallet, isLoading: isLoadingWallet, refetch: refetchWallet } = useFetchCustomerWallet();
  const updateTransactions = async () => {
    try {
      await fetchTxnCustomerLive();
      await fetchTxnUsdtCustomerLive();
      refetchWallet()
    } catch (error) {
      // console.log(error);
    }
  };
  useEffect(() => {
    const interval = setInterval(() => {
      updateTransactions();
    }, 20000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    refetchWallet();
  }, [])


  return isLoadingWallet ? <div className='mt-6'><Loader /></div> : (
    <div className="relative min-h-screen ">
      {/* <ParticlesBackground /> */}
      <div className="relative z-10 container mx-auto mt-8 md:px-8 px-3.5">

        <div className="container mx-auto mt-8 px-8">
          <PageTitle title='My Wallet ' />
          <div className="grid lg:grid-cols-2 gap-6">

            {/* Left Column - Main Balance */}
            <div className="space-y-6 lg:col-span-1 col-span-3 ">
              <div className="text-slate-200 flex items-center px-4  rounded-lg sm:py-2 pt-1  relative overflow-hidden min-h-[150px] bg-[linear-gradient(320deg,#6b4abe_30%,#3953b0)]">
                <Image src={walletcardbg} alt={"bgimg"} className='w-50 absolute -right-[50px] -bottom-[87px] opacity-20' />
                <div className="mb-4">
                  <h4 className="md:text-xl text-[12px] flex items-center">Total Assets <span className='md:text-sm text-[12px] mx-1' >(USDT)</span>
                    <span className='cursor-pointer' onClick={() => setSsetHideMainBalance(!hideMainBalance)}>
                      {hideMainBalance ? <GoEye className='mx-2 text-sm' /> : <GoEyeClosed className='mx-2 text-sm' />}
                    </span>
                  </h4>
                  <h2 className=" text-2xl font-bold mt-1.5">
                    {hideMainBalance ? 'X.XX' : wallet?.mainbalance?.toFixed(2)}
                    <span className="md:text-[16px] text-sm ml-1"> MTHT</span>
                  </h2>
                  <span className="block md:text-md text-[12px] font-medium  text-gray-400 mb-4 -mt-1">$ {hideMainBalance ? 'X.XX' : wallet?.mainbalanceamount?.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className='lg:col-span-2 col-span-3 md:mt-0 place-self-center'>
              <div className="navigation flex justify-center md:gap-20  gap-8 ">
                <div className='flex flex-col items-center justify-center flex-1/3  rounded-sm max-w-[fit-content] p-2 '>
                  <Link className='' href="/user/deposit">
                    <Image className='border-1 mx-auto border-slate-200 p-2 rounded-sm' width={45} height={45} src={depositimg} alt='' />
                    {/* <PiHandWithdrawFill className='text-white text-6xl rounded-sm mb-1 border-1 border-white py-2 px-3' /> */}
                    <span className='text-white sm:text-sm text-[12px]'>
                      Deposit
                    </span>
                  </Link>
                </div>
                <div className='flex flex-col items-center justify-center flex-1/3  rounded-sm max-w-[fit-content] p-2 '>
              <Link className='' href="/user/withdrawl">
                <Image className='border-1 mx-auto border-slate-200 p-2 rounded-sm' width={45} height={45} src={withdrawimg} alt='' />
                <span className='text-white sm:text-sm text-[12px]'>
                  Withdraw
                </span>
              </Link>
            </div>
                {/* <div className='flex flex-col items-center justify-center flex-1/3  rounded-sm max-w-[fit-content] p-2 '>
                  <Link className='' href="/user/fundtransfer"> */}
                    {/* <Image className='border-1 mx-auto border-slate-200 p-2 rounded-sm' width={45} height={45} src={transferimg} alt='' /> */}
                    {/* <TbTransfer className='text-white text-6xl rounded-sm mb-1 border-1 border-white py-2 px-3' /> */}
                    {/* <span className='text-white sm:text-sm text-[12px]'>
                      Transfer
                    </span> */}
                  {/* </Link> */}
                {/* </div> */}
              </div>
            </div>


            {/* Middle Column - Deposit/Withdrawal/Royalty */}
            <div className="space-y-2.5 col-span-3 gap-3 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 custom-bg-pair">
              <div className=''>
                <WalletCard
                  title="Deposit Wallet"
                  amount={wallet?.depositwalletamount}
                  imgsrc={tokeniconimg}
                  wallet={wallet?.depositwallet}
                />
              </div>
              <div className=''>
                <WalletCard
                  title="Staking Reward"
                  amount={wallet?.stakingwalletamount}
                  imgsrc={tokeniconimg}
                  wallet={wallet?.stakingwallet}
                />
              </div>
              <div className=''>
                <WalletCard
                  title="Affiliate Reward"
                  amount={wallet?.affiliatewalletamount}
                  imgsrc={tokeniconimg}
                  wallet={wallet?.affiliatewallet}
                />
              </div>
              <div className=''>
                <WalletCard
                  title="MTHT Pay wallet"
                  amount={wallet?.mthtwalletamount}
                  imgsrc={tokeniconimg}
                  wallet={wallet?.mthtwallet}
                />
              </div>
              <div className=''>
                <WalletCard
                  title="Royalty Wallet"
                  amount={wallet?.royaltywalletamount}
                  imgsrc={tokeniconimg}
                  wallet={wallet?.royaltywallet}
                />
              </div>
              <div className=''>
                <WalletCard
                  title="USDT Wallet"
                  amount={wallet?.USDTWalletamount}
                  imgsrc={tokeniconimg}
                  wallet={wallet?.USDTWallet}
                />
              </div>
            </div>
          </div>
          <div className="mt-8">
            {/* <Tabs tabs={tabData} /> */}
            {/* <Deposit/> */}
          </div>
        </div>
      </div>
    </div>
  )
}