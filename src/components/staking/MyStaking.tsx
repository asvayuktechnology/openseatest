'use client';
import React, { useEffect, useState } from 'react';
import PageTitle from '../ui/common/pagetitle/PageTitle';
import Image from 'next/image';
import StakingCard from '../cards/StakingCard';
import Button from '../ui/common/input/Button';
import moment from 'moment';
import { useFetchMyPackageList, useFetchStakingSummery } from '@/services/customerService';
import Loader from '../ui/common/Loader';
import Stakenow from './Stakenow';
import { useDebounce } from '@/hooks/useDebounce';
import { useFetchAuthprofile } from "@/services/authService";

//fhdfh
const MyStaking = () => {
    const defaultLimt = 30;
    const [mypackageParams, setMypackageParams] = useState({
        page: 1,
        limit: defaultLimt
    });
    const debounce = useDebounce(mypackageParams, 1000)
    const [showStakeNow, setShowStakeNow] = useState(false);
    const { data: summary, refetch: refetchSumeryData } = useFetchStakingSummery()
    const { data: mypackage, isLoading: isLoadingMypackage, refetch: refetchMyPackage } = useFetchMyPackageList(mypackageParams);
    const refreshPageData = () => {
        refetchMyPackage();
        refetchSumeryData();
    };
    const handdeLoadMore = (limit: number) => setMypackageParams(current => ({ ...current, limit }))
    const { data: userData, isLoading, refetch } = useFetchAuthprofile();
    useEffect(() => {
        refreshPageData()
    }, [])
    useEffect(() => {
        refetchMyPackage();
    }, [debounce])


    return (
        <div className="container mx-auto mt-8 px-8">
            <PageTitle title='Staking' />

            {/* Left Panel - User Info */}
            <div className={` rounded-md relative`}>
                <div className={`md:shadow-2xl pt-4 p-6 md:px-6 px-0 md:pb-10 pb-0 rounded-md grid grid-cols-1 lg:grid-cols-3 gap-8 items-center   ${!showStakeNow ? "md:mb-18 pb-4" : "md:mb-18 pb-3"}`}>
                    <div className='lg:col-span-1'>
                        <div className="coinimgnname flex items-center justify-start gap-2.5 mb-4 ">
                            <Image
                                src="/images/tokenicon.svg"
                                width={60}
                                height={60}
                                alt="Company Logo"
                                priority
                            />
                            <span className='text-xl font-medium text-slate-200'>Mermaid</span>
                        </div>
                        <div className="flex gap-3">
                            <div className="space-y-2 sm:text-md text-[12px] text-slate-200">
                                <div className='flex gap-2  '> <span className='w-[110px]'> Max Limit</span><span className='text-white'> : </span>{summary?.settings?.maxLimit}</div>
                                <div className='flex gap-2  '> <span className='w-[110px]'>Daily Profit Ratio</span> <span className='text-white'> : </span>{summary?.settings?.dailyProfitRatio}%</div>
                                <div className='flex gap-2  '> <span className='w-[110px]'>Annual Percentage Yield</span> <span className='text-white'> : </span>{summary?.settings?.annualPercentYield ?? 0}% </div>
                                <div className='flex gap-2  '> <span className='w-[110px]'>Minimum Amount</span> <span className='text-white'> : </span>{summary?.settings?.minAmount} MTHT </div>
                                <div className='flex gap-2  '> <span className='w-[110px]'>Maximum Amount</span> <span className='text-white'> : </span>{summary?.settings?.maxAmount} MTHT </div>
                                <div className='flex gap-2  '> <span className='w-[110px]'>Conversion Ratio</span> <span className='text-white'> : </span>1 MTHT ~ {summary?.settings?.conversionRatio} USDT</div>
                                {/* <div className='flex gap-2  '> <span className='w-[110px]'>Conversion Ratio</span> <span className='text-white'> : </span>{summary?.settings?.conversionRatio} MTHT ~ 1 USDT </div> */}
                                <div className='flex gap-2  '> <span className='w-[110px]'>Customer Name</span> <span className='text-white'> : </span>{`${userData?.data?.firstName}  ${userData?.data?.lastName}`} </div>
                                <div className='flex gap-2  '> <span className='w-[110px]'>Customer Email</span> <span className='text-white'> : </span>{userData?.data?.emailAddress ?? '-'} </div>
                            </div>

                        </div>
                    </div>
                    <div className='lg:col-span-2 md:mb-5 flex flex-col-reverse'>
                        {/* <div className={`flex items-center justify-center gap-3  mb-5 absolute md:-bottom-10 ${!showStakeNow ? "bottom-25" : "-bottom-15"}  left-1/2 -translate-x-1/2 w-full`}>
                            <Button
                                text=''
                                type='button'
                                onClick={() => setShowStakeNow(true)}
                                active={!showStakeNow}
                                className='px-1 text-[14px] md:text-[16px] max-w-[175px] rounded-md w-full font-semibold'

                            >
                                Stake Now
                            </Button>
                            <Button
                                text=''
                                type='button'
                                onClick={() => setShowStakeNow(false)}
                                active={showStakeNow}
                                className='px-1 text-[14px] md:text-[16px] max-w-[175px] rounded-md w-full font-semibold'
                            >
                                My Staking
                            </Button>
                        </div> */}
                        {!showStakeNow ?
                            (

                                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:mt-8 mt-5">
                                    <div>
                                        <div className='text-slate-200 text-sm font-semibold mb-1 text-center'>Total Active Staking Amount</div>
                                        <div className='p-2 text-center font-medium text-lg rounded-full bg-[#12A7CC] text-white'>{summary?.totalActiveAmount ?? 0} MTHT</div>
                                    </div>
                                    <div>
                                        <div className='text-slate-200 text-sm font-semibold mb-1 text-center'>Total Expired Staking Amount</div>
                                        <div className='p-2 text-center font-medium text-lg rounded-full bg-[#D13E5F] text-white'>{summary?.expiredStakingTotal} MTHT</div>
                                    </div>
                                    <div>
                                        <div className='text-slate-200 text-sm font-semibold mb-1 text-center'>Total Active Packages</div>
                                        <div className='p-2 text-center font-medium text-lg rounded-full bg-[#3F62C0] text-white'>{summary?.totalActivecount ?? 0}</div>
                                    </div>
                                    <div>
                                        <div className='text-slate-200 text-sm font-semibold mb-1 text-center'>Total Expired Packages</div>
                                        <div className='p-2 text-center font-medium text-lg rounded-full bg-[#D13E5F] text-white'>{summary?.expiredStakingcount}</div>
                                    </div>
                                </div>

                            )
                            :
                            (<div className='md:flex hidden items-center justify-center gap-6 md:mt-8 mt-20 '>
                                <div>
                                    <div className='text-slate-200 text-sm text-center mb-1 font-semibold max-w-[80%] mx-auto'>Total Active Staking Amount</div>
                                    <div className='p-1 text-center font-medium text-lg rounded-full bg-[#12a7cc] text-white'>${summary?.totalActiveAmount ?? 0}</div>
                                </div>
                                <div>
                                    <div className='text-slate-200 text-sm text-center mb-1 font-semibold max-w-[80%] mx-auto'>Total Expired Staking Amount</div>
                                    <div className='p-1 text-center font-medium text-lg rounded-full bg-[#d13e5f] text-white'>${summary?.expiredStakingTotal}</div>
                                </div>
                            </div>)
                        }
                        <div className={`md:hidden  flex items-center justify-center gap-3  w-full md:mt-10 my-3`}>
                            <Button
                                text=''
                                type='button'
                                onClick={() => setShowStakeNow(true)}
                                active={!showStakeNow}
                                className='px-1 text-[14px] md:text-[16px] max-w-[175px] rounded-md w-full font-semibold'

                            >
                                Stake Now
                            </Button>
                            <Button
                                text=''
                                type='button'
                                onClick={() => setShowStakeNow(false)}
                                active={showStakeNow}
                                className='px-1 text-[14px] md:text-[16px] max-w-[175px] rounded-md w-full font-semibold'
                            >
                                My Staking
                            </Button>
                        </div>
                    </div>
                </div>
                <div className={`md:flex hidden items-center justify-center gap-3  w-full mt-10`}>
                    <Button
                        text=''
                        type='button'
                        onClick={() => setShowStakeNow(true)}
                        active={!showStakeNow}
                        className='px-1 text-[14px] md:text-[16px] max-w-[175px] rounded-md w-full font-semibold'

                    >
                        Stake Now
                    </Button>
                    <Button
                        text=''
                        type='button'
                        onClick={() => setShowStakeNow(false)}
                        active={showStakeNow}
                        className='px-1 text-[14px] md:text-[16px] max-w-[175px] rounded-md w-full font-semibold'
                    >
                        My Staking
                    </Button>
                </div>
            </div>

            {/* CONDITIONAL DISPLAY: Either Staking Cards OR Stake Now Section */}
            {!showStakeNow ? isLoadingMypackage ? (<div className='mt-10'><Loader /></div>) : (
                <>
                    <div className='md:my-16 my-2 grid xl:grid-cols-3 md:grid-cols-2 gap-3'>
                        {mypackage?.data?.map((itm, key) => (
                            <StakingCard
                                status={itm?.status}
                                amount={itm?.amount}
                                date={moment(itm?.purchaseDate).format('DD/MM/YYYY')}
                                time={moment(itm?.purchaseDate).format('hh:mm a')}
                                key={key}
                            />
                        ))}
                    </div>
                    {mypackage?.totalCount && mypackage?.totalCount > mypackageParams?.limit ? (
                        // <Button text='Load more' onClick={() => handdeLoadMore(mypackageParams?.limit + defaultLimt)} isLoading={isLoadingMypackage} />
                        <Button text='' className='loadmore relative' onClick={() => handdeLoadMore(mypackageParams?.limit + defaultLimt)} isLoading={isLoadingMypackage} >
                            <span className="circle" aria-hidden="true">
                                <span className="icon arrow"></span>
                            </span>
                            <span className="button-text">Load More</span>
                        </Button>
                    ) : null}
                </>
            ) : (
                <div className='md:my-8 grid grid-cols-1 '>
                    <Stakenow refreshPage={refreshPageData} />
                </div>
            )}
        </div>
    );
};

export default MyStaking;
