"use client"
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import FeaturesSection from '../home/FeaturesSection';
import GameCard from '../GameCard';
import { FaDice, FaRocket, FaGamepad, FaChess } from 'react-icons/fa';
import mainbanner from "../../../public/images/mainbanner.jpg";
import mainbanner2 from "../../../public/images/mainbanner2.jpg";
import Link from 'next/link';
import { useFetchMarketData } from "@/services/cryptoService";
import BannerCarousel from '../ui/BannerCarousel';
import NewsAnoucement from '../ui/NewsAnoucement';
import { AppMenus, SocialMenus } from '@/config/constants';
import { useFetchAnnoucement } from '@/services/blogService';
export default function Stakings() {
    const imageList = [mainbanner, mainbanner2];
      const { data: annoucement,  isLoading: isLoadingAnnoucement,   refetch: refetchAnnoucement} = useFetchAnnoucement();

      useEffect(() => {
        refetchAnnoucement()
      }, []);

    return (
        <>

            <div className="text-center rounded-b-[30px] md:min-h-[550px] h-[209px] overflow-hidden" >
                <BannerCarousel images={imageList} />
            </div>
            <div className="boxlayout max-w-[1320px] mx-auto">
                <NewsAnoucement announcement={annoucement?.text ?? ''} />    
                {/* Main menus */}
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
                <div className="grid grid-cols-2 gap-4 mt-4 px-3">
                    <div className="relative w-full h-[200px] rounded-lg overflow-hidden ">
                        <BannerCarousel disableRounded images={['/images/blue1.jpg', '/images/wallet.jpg']} />
                    </div>
                    <div className="relative w-full h-[200px] rounded-lg overflow-hidden ">
                        <BannerCarousel disableRounded images={['/images/blue2.png', '/images/staking.jpg']} />
                    </div>
                </div>
                {/* Socila icons */}
                <div className="flex flex-wrap mt-6 px-2.5">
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
        </>
    );
}
