"use client"
import React, { useEffect, useState } from 'react'
import Card from '../cards/Card'
import PageTitle from '../ui/common/pagetitle/PageTitle'
import { useFetchCustomerWallet } from '@/services/customerService'
import Button from '../ui/common/input/Button';
import { useRouter } from 'next/navigation';
import Loader from '../ui/common/Loader';
import { FaEye, FaEyeSlash, FaPlusCircle } from "react-icons/fa";
import { LuCirclePlus } from 'react-icons/lu'
import { IoEyeOffOutline, IoEyeOutline } from 'react-icons/io5'
import { GoEye, GoEyeClosed } from 'react-icons/go'
import dashbgimg from '../../../public/images/dashmainbg.png'
import cardbg2 from '../../../public/images/toadyaffiliatebg.svg'
import cardbg1 from '../../../public/images/todaystakingbg.svg'
import cardbg3 from '../../../public/images/totalaffiliatebg.svg'
import cardbg4 from '../../../public/images/totalstakingbg.svg'
import Image from 'next/image'
import Link from 'next/link'
import { AppMenus, SocialMenus } from '@/config/constants'
import BannerCarousel from '../ui/BannerCarousel'
import GameCard from '../GameCard'
import { useFetchBanner } from '@/services/blogService'

export default function UserDashboard() {
  const [showMainBalance, setShowMainBalance] = useState(true);
  const router = useRouter();
  const { data, isLoading, refetch } = useFetchCustomerWallet();
  const { data: banner, isLoading: isLoadingBanner, refetch: refetchBanner } = useFetchBanner();
  const miniBanners = Array.isArray(banner)
    ? banner
      .filter(bannerimg => bannerimg.type === "minibanner")
      .map(minibanner => minibanner)
    : [];

        const LeftBanners = miniBanners
      .filter(banner => banner.position === "left")
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map(banner => banner.image);

  const RightBanners = miniBanners
      .filter(banner => banner.position === "right")
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map(banner => banner.image)

  useEffect(() => {
    refetch();
    refetchBanner();
  }, [refetch])

  return (
    <div className='px-4'>
      {isLoading ? <Loader /> : (
        <div className="container mx-auto mt-4  ">
          <PageTitle title='Dashboard' />
          <div className="grid grid-cols-2 mb-7 text-white bg-[#253172] px-5 rounded-md py-7" style={{ backgroundImage: `url(${dashbgimg.src})`, backgroundRepeat: "no-repeat", backgroundPosition: "100% 20px", backgroundSize: "155px" }}>
            <div className="mainbalance">
              <h2 className='md:text-2xl text-[11px] sm:font-semibold mb-2 flex items-center gap-2'>
                Total Assets (USDT) <span className='cursor-pointer' onClick={() => setShowMainBalance(!showMainBalance)}> {showMainBalance ? <GoEyeClosed size={13} /> : <GoEye size={13} />}</span>
              </h2>
              <p className='md:text-2xl text-[20px] font-semibold text-white mb-0'>
                {showMainBalance ? data?.mainbalance?.toFixed(2) ?? 0 : "X.XX"} <span className='text-[16px]'> MTHT </span>
              </p>
              <p className='text-[12px] text-[#9b9fb9] font-semibold mb-0'>
                ${showMainBalance ? data?.mainbalanceamount?.toFixed(1) ?? 0 : "X.XX"}
              </p>
            </div>
            <div className="depositwrewardrapper text-end content-end flex justify-end items-center">
              <div className=''>
                <Button text='Deposit' className='flex items-center gap-2 font-semibold rounded-md px-2 text-sm' onClick={() => router.push('/user/deposit')} >
                  <LuCirclePlus size={24} />
                </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2  md:gap-2 gap-3 custom-bg-pair">
            <Card
              title="Today Staking"
              reward={data?.todayStakingReward?.toFixed(2) ?? 0}
              href='/user/mystaking'
              rewardAmount={data?.todayStakingRewardamount?.toFixed(2) ?? 0}
              tooltext={"Today Staking"}
              cardbg={cardbg1.src}

            />
            <Card
              title="Today Affiliate"
              reward={data?.todayAffiliateReward?.toFixed(2) ?? 0}
              rewardAmount={data?.todayAffiliateRewardamount?.toFixed(2) ?? 0}
              tooltext={"Today Affiliate"}
              cardbg={cardbg2.src}
            />
            <Card
              title="Total Affiliate"
              reward={data?.alltimeaffiliate?.toFixed(2) ?? 0}
              rewardAmount={data?.alltimeaffiliateamount?.toFixed(2) ?? 0}
              // reward={data?.affiliatewallet?.toFixed(2) ?? 0}
              // rewardAmount={data?.affiliatewalletamount?.toFixed(2) ?? 0}
              tooltext={"Today Total Affilate"}
              cardbg={cardbg3.src}
            />
            <Card
              title=" Total Staking"
              reward={data?.alltimestaking?.toFixed(2) ?? 0}
              rewardAmount={data?.alltimestakingamount?.toFixed(2) ?? 0}
              // reward={data?.stakingwallet?.toFixed(2) ?? 0}
              // rewardAmount={data?.stakingwalletamount?.toFixed(2) ?? 0}
              tooltext={"Today Total Staking"}
              cardbg={cardbg4.src}
            />
          </div>
          <div className="px-4 sm:my-7 my-5">
            <div className="text-white grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 sm:gap-4 gap-x-4 sm:py-4 rounded-xl mb-7">
              {AppMenus?.primary?.map((item, key) => (
                <Link href={item?.href} key={key} className="text-center mb-3 ">
                  <div className="flex flex-col items-center">
                    <div className=" relative sm:mb-0 mb-1 rounded-xl sm:p-8 p-5">
                      <Image
                        src={item.src}
                        alt={item.name}
                        fill
                        className="rounded-md object-contain md:max-w-[40px] max-w-[30px]   mx-auto"
                      />

                    </div>
                    <div className="md:text-sm text-[14px] font-normal leading-tight text-center max-w-[75%] max-auto">
                      {item?.name}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4 md:px-3">
            <div className="relative w-full h-[200px] rounded-lg overflow-hidden ">
              <BannerCarousel notbanner disableRounded images={LeftBanners} />
            </div>
            <div className="relative w-full h-[200px] rounded-lg overflow-hidden ">
              <BannerCarousel notbanner disableRounded images={RightBanners} />
            </div>
          </div>
          {/* Socila icons */}
          <div className="flex flex-wrap mt-6 md:px-2.5">
            {SocialMenus?.map((menu, key) => (
              <GameCard key={key}
                href={menu?.href}
                title={menu?.title}
                icon={menu?.icons}
              />
            ))}
          </div>
          {/* Secondary menus */}
          <div className="px-4 sm:my-7 my-5">
            <div className="text-white grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 sm:gap-4 gap-x-4 sm:py-4 rounded-xl mb-7">
              {AppMenus?.secondary?.map((item, key) => (
                <Link href={item?.href} key={key} className="text-center mb-3 ">
                  <div className="flex flex-col items-center">
                    <div className=" relative sm:mb-0 mb-1 rounded-xl sm:p-8 p-5">
                      <Image
                        src={item.src}
                        alt={item.name}
                        fill
                        className="rounded-md object-contain md:max-w-[40px] max-w-[30px]  mx-auto "
                      />

                    </div>
                    <div className="md:text-sm text-[14px] font-normal leading-tight text-center max-w-[75%] max-auto">
                      {item?.name}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}