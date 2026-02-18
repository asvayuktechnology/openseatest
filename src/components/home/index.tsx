"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import FeaturesSection from "./FeaturesSection";
import GameCard from "../GameCard";
import Link from "next/link";
import { useFetchMarketData } from "@/services/cryptoService";
import CoinListTable from "../ui/common/coinTable";
import Loader from "../ui/common/Loader";
import BannerCarousel from "../ui/BannerCarousel";
import NewsAnoucement from "../ui/NewsAnoucement";
import { useFetchAnnoucement, useFetchBanner } from "@/services/blogService";


export default function Home() {
  const [limit, setLimit] = useState(30);
  const { data: banner, isLoading: isLoadingBanner, refetch: refetchBanner } = useFetchBanner();
  const { data: annoucement, isLoading: isLoadingAnnoucement, refetch: refetchAnnoucement } = useFetchAnnoucement();

  const { data, isLoading, refetch } = useFetchMarketData(limit);
  // const imageList =  Array.isArray(banner) && banner.map((bannerimg)=>(bannerimg.image))
  const mainBannerimageList = Array.isArray(banner)
    ? banner
      .filter(bannerimg => bannerimg.type === "mainbanner")
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map(mainbanner => mainbanner.image)
    : [];

  const miniBanners = Array.isArray(banner)
    ? banner
      .filter(bannerimg => bannerimg.type === "minibanner")
      .map(minibanner => minibanner)
    : [];

  useEffect(() => {
    refetch();
  }, [limit]);

  useEffect(() => {
    refetchBanner();
    refetchAnnoucement()
  }, []);

  // console.log('banner', banner)
  return (
    <>
      {/* Banner */}
      <div className="text-center rounded-b-[30px] md:min-h-[550px] h-[209px] overflow-hidden">
        {/* <Image src={mainbanner} width={1000} height={600} alt='bannerr' /> */}
        <BannerCarousel images={mainBannerimageList} />
      </div>
      <div className="boxlayout max-w-[1320px] mx-auto">
        {/* News Ticker */}
        <NewsAnoucement announcement={annoucement?.text ?? ''} />   
        {/* Features */}
        <FeaturesSection miniBanners={miniBanners} />
        {/* Game Cards Section */}
        <div className="container mx-auto px-4 sm:py-8">
          <div className="flex flex-wrap  ">
            {/* Spin Wheel */}
            <GameCard
              href="/spinandwin"
              title="Spin Wheel"
              icon={
                <svg
                  viewBox="0 0 200 200"
                  width={"40px"}
                  height={"40px"}
                  fill="#0f3ea8"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g>
                    <path
                      fillRule="evenodd"
                      d="M82.2,47.9c-3.5-8.3,4.5-17.3,14.1-17.3h7.5c9.5,0,17.8,9.5,14.1,17.3l-11.5,21.3c-2.1,3.5-6.7,4.6-10.2,2.5-1.1-.7-2-1.6-2.6-2.7l-11.3-21.1ZM106.3,46.4l-6.3,10.8-6.3-10.8c-.8-1.4-.3-3.1,1.1-3.9.4-.3.9-.4,1.4-.4h7.5c1.6,0,2.8,1.3,2.8,2.9s0,1-.4,1.4Z"
                    />
                    <path d="M70.9,52.7c-30.2,16.1-41.7,53.6-25.6,83.8,16.1,30.2,53.6,41.7,83.8,25.6,30.2-16.1,41.7-53.6,25.6-83.8-5.8-10.9-14.7-19.8-25.6-25.6-1.6-.8-3.5-.2-4.5,1.3-2.3,3.8-4.3,7.3-6.3,10.8-3,5.3-6.3,10.8-10.5,18.6-1.2,2.6-.2,5.6,2.3,7,2.4,1.7,5.8,1.1,7.5-1.3l12.8-22.1c10.8,8.1,17.9,20.2,19.6,33.6h-25.6c-3.1.3-5.4,2.9-5.3,6,0,2.8,2,5.1,4.8,5.3h26.4c-1.2,14.5-8.8,27.7-20.6,36.1l-13.3-22.8c-1.7-2.3-4.8-3-7.3-1.5-2.7,1.3-3.9,4.5-2.8,7.3l13.3,23.1c-12.7,5.4-27,5.4-39.7,0l13.3-23.1c1.2-3-.4-6.4-3.4-7.6-2.4-.9-5-.2-6.6,1.8l-13.3,23.1c-11.7-8.6-19.1-21.7-20.6-36.1h26.9c2.7-.2,4.8-2.5,4.8-5.3,0-3.1-2.2-5.7-5.3-6h-25.6c1.7-13.4,8.8-25.5,19.6-33.6l12.8,22.1c1.6,2.4,4.9,3,7.3,1.4,0,0,.2,0,.2-.2,2.6-1.3,3.6-4.4,2.3-6.9l-17.1-29.3c-.5-1.5-2.2-2.3-3.7-1.8-.2,0-.3,0-.5.2Z" />
                    <path d="M94.2,106.9c0-3.1,2.5-5.7,5.6-5.8h.5c3.2,0,5.8,2.6,5.8,5.8s-2.6,5.8-5.8,5.8h-.3c-3.2,0-5.7-2.6-5.8-5.8Z" />
                  </g>
                </svg>
              }
            />

            {/* Scratch Card */}
            <GameCard
              href="/scratchandwin"
              title="Scratch Card"
              icon={
                <svg
                  viewBox="0 0 200 200"
                  width={"40px"}
                  height={"40px"}
                  fill="#0f3ea8"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g>
                    <path d="M160.5,32.4c2.4,2.4,2.3,6.3,0,8.6l-18.7,18.3c-2.7,2.1-6.6,1.7-8.8-1-1.9-2.4-1.8-5.7.2-8l18.7-18c2.4-2.4,6.3-2.4,8.8,0Z" />
                    <path d="M164.1,55.1c2.4,2.4,2.4,6.3,0,8.8l-9,8.8c-2.5,2.4-6.4,2.3-8.8-.2-2.3-2.4-2.3-6.2,0-8.6l8.8-8.8c2.5-2.4,6.5-2.4,9,0Z" />
                    <path d="M149.9,111.1c-2.4-2.3-6.2-2.4-8.8-.2l-.7.5c-2.2,2.1-2.3,5.6-.2,7.8l-13.3,4c-3.4,1.1-5.7,4.3-5.7,7.8v14.2l-10.9-5.2c-3.3-1.6-7.4-.7-9.7,2.1l-8.8,11.4-6.9-12.6c-1.7-3.1-5.1-4.7-8.5-4l-13.8,2.1 2.6-12.3c.7-3.2-.6-6.5-3.3-8.3l-12.1-8.1 10.4-8.1c2.8-2.2,3.9-5.9,2.6-9.3l-5-13.3 13.3,1.2c3.6.3,7-1.9,8.3-5.2l4.7-13.1c2.3,2.4,6.1,2.4,8.5,0l.2-.2c2.4-2.4,2.4-6.3,0-8.8l-4.7-4.7c-3.1-3.2-8.2-3.2-11.3,0-.9.8-1.5,1.9-1.9,3l-6.2,16.4-16.8-1.4c-4.4-.4-8.4,2.8-8.8,7.3.1,1.2.3,2.5.5,3.6l6.2,16.6-12.6,10c-3.5,2.8-4.1,7.9-1.3,11.4.5.6,1.1,1.2,1.8,1.6l14.5,9.7-3.1,15.9c-.9,4.5,2,8.8,6.5,9.7,1,.2,2,.2,3,0l17.1-3.1 8.3,15.7c2.2,4,7.2,5.4,11.2,3.1.9-.5,1.7-1.2,2.3-1.9l11.2-13.5 14,6.6c4.1,1.9,8.9.2,10.8-3.9.5-1.1.8-2.3.8-3.5v-18l17.1-5.2c4.3-1.3,6.7-5.8,5.4-10.1-.4-1.3-1.1-2.5-2.1-3.4l-4.8-4.3Z" />
                    <path d="M92.7,71c-9,12.6-6.1,30.2,6.6,39.2,6.8,4.9,15.5,6.4,23.6,4.3,8.2-2.4,15-8.3,18.5-16.1,6-14.4-.8-30.9-15.2-36.9-5.6-2.4-11.9-2.8-17.8-1.3-6.3,1.8-11.8,5.6-15.7,10.9ZM130.7,83.4c2.2,8.4-2.8,17-11.2,19.2-8.4,2.2-17-2.8-19.2-11.2-2.2-8.4,2.7-17,11.1-19.2s17,2.8,19.2,11.1Z" />
                  </g>
                </svg>
              }
            />

            {/* Colour Game (Dice) */}
            <GameCard
              href="/colorgame"
              title="Colour Game"
              icon={
                <svg
                  viewBox="0 0 200 200"
                  width={"40px"}
                  height={"40px"}
                  fill="#0f3ea8"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M63.7,76.7c0-7.7,6.2-14,14-14s14,6.2,14,14-6.2,14-14,14-14-6.2-14-14Z" />
                  <path d="M77.7,109.3c-7.7,0-14,6.2-14,14s6.2,14,14,14 14-6.2,14-14-6.2-14-14-14Z" />
                  <path d="M108,76.7c0-7.7,6.2-14,14-14s14,6.2,14,14-6.2,14-14,14-14-6.2-14-14Z" />
                  <path d="M122,109.3c-7.7,0-14,6.2-14,14s6.2,14,14,14 14-6.2,14-14-6.2-14-14-14Z" />
                  <path
                    fillRule="evenodd"
                    d="M50.4,30.6c-10.9,0-19.7,8.7-19.8,19.5v99.5c0,10.9,8.7,19.7,19.5,19.8h99.5c10.9,0,19.7-8.7,19.8-19.5V50.4c0-10.9-8.7-19.7-19.5-19.8H50.4Zm106,19.8c0-3.7-3-6.7-6.7-6.8H50.4c-3.7,0-6.7,3-6.8,6.7v99.2c0,3.7,3,6.7,6.7,6.8h99.2c3.7,0,6.7-3,6.8-6.7V50.4Z"
                  />
                </svg>
              }
            />

            {/* Option Trading (Bars) */}
            <GameCard
              href="/optiontrading"
              title="Option Trading"
              icon={
                <svg
                  viewBox="0 0 200 200"
                  width={"40px"}
                  height={"40px"}
                  fill="#0f3ea8"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M46.2,169.3c-6.1,0-11-4.9-11-11v-34.4c0-6.1,4.9-11,11-11s11,4.9,11,11v34.4c0,6.1-4.9,11-11,11Z" />
                  <path d="M99.1,169.3c-6.1,0-11-4.9-11-11V41.4c0-6.1,4.9-11,11-11s11,4.9,11,11v116.9c0,6.1-4.9,11-11,11Z" />
                  <path d="M152.4,127.5c-6.1,0-11-4.9-11-11v-50.8c0-6.1,4.9-11,11-11s11,4.9,11,11v50.8c0,6.1-4.9,11-11,11Z" />
                </svg>
              }
            />
          </div>
        </div>

        <div className="min-h-10  px-4">
          <div className="container mx-auto md:px-4 sm:py-8 py-5">
            <div className="flex flex-wrap justify-center">
              {[
                {
                  label: "Metaverse",
                  img: "images/metaverse.svg",
                  href: "/metaverse",
                },
                {
                  label: "Staking",
                  img: "images/staking.svg",
                  href: "/user/dashboard",
                },
                {
                  label: "Bidding",
                  img: "images/bidding.svg",
                  href: "/bidding",
                },
                {
                  label: "Refer & Earn",
                  img: "images/referral.svg",
                  href: "/user/profile",
                },
                {
                  label: "MTHT",
                  img: "/images/tokeniconblue.svg",
                  href: "/mtht",
                },
                { label: "Blog", img: "images/blog.svg", href: "/blog" },
              ].map((item, index) => (
                <Link
                  href={item?.href}
                  key={index}
                  className="w-1/3 lg:w-1/6 text-center mb-6 px-2"
                >
                  <div className="flex flex-col items-center text-[#231c47] text-[14px] font-normal leading-none">
                    <Image
                      width={50}
                      height={100}
                      src={item.img}
                      alt={item.label}
                      className="max-w-[50px] rounded-md mb-2"
                    />
                    <div className="text-white">{item.label}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="px-4">
          {/* gainers loosers list  */}
          {isLoading ? <Loader /> : <CoinListTable data={data?.data ?? []} />}
        </div>
      </div>
    </>
  );
}
