"use client"
import React, { useEffect, useState } from 'react'
import TextInput from '../ui/common/input/TextInput'
import BannerCarousel from '../ui/BannerCarousel'
import mainbanner from "../../../public/images/mainbanner.jpg"
import { useFetchCenterlizeExchangeData, useFetchDcenterlizeExchangeData } from '@/services/cryptoService';
import CoinListTable from '../ui/common/coinTable';
import Loader from '../ui/common/Loader';
import Button from '../ui/common/input/Button';
import { MarketCoinCardData } from "@/types/cryptotypes";
import { useFetchBanner } from '@/services/blogService'
import CustomBannerCarousel from '../ui/CustomBanner'

export const SearchcentarlizeExchange = () => {
    const [limit, setLimit] = useState(30);
    const [keyword, setKeyword] = useState('');
    const [filterredData, setFiltredData] = useState<MarketCoinCardData[]>([])
    const { data, isLoading, refetch } = useFetchCenterlizeExchangeData(limit); 
    //       const { data: banner, isLoading: isLoadingBanner, refetch: refetchBanner } = useFetchBanner();
    //     const mainBannerimageList = Array.isArray(banner)
    // ? banner
    //   .filter(bannerimg => bannerimg.type === "mainbanner")
    //   .sort((a, b) => a.sortOrder - b.sortOrder)
    //   .map(mainbanner => mainbanner.image)
    // : [];
    const loadMore = () => {
        setLimit(limit + limit);
    };
    const imageList = [mainbanner];
    console.log('imageList', imageList)
    const filterListData = () => {
        const lowerKeyword = keyword.toLowerCase();
        const filtrdArray = data?.data?.filter(item =>
            item?.symbol?.toLowerCase().includes(lowerKeyword)
        );
        setFiltredData(filtrdArray ?? [])
    }
    useEffect(() => {
        refetch();
    }, [limit]);
    useEffect(() => {
        filterListData()
    }, [keyword, data])
    return (
        <>
            <div className="text-center rounded-b-[30px] h-[210px] overflow-hidden" >
               <CustomBannerCarousel images={imageList} />
               
            </div>
            <div className='px-3 pt-6'>
                <h1 className='text-[20px] capitalize text-white font-medium pb-4'>Centralized Exchanges</h1>
                <TextInput type='centarlizeExchange' label='Search exchange' className='text-sm text-white' authinput onChange={(e) => setKeyword(e?.target?.value)} />
                {isLoading ? <Loader /> : <CoinListTable data={filterredData} />}
                {
                    data?.totalCount && limit < data?.totalCount ? (
                        // <Button text='Load more' onClick={loadMore} />
                         <Button text='' className='loadmore relative' onClick={loadMore} >
                                <span className="circle" aria-hidden="true">
                                    <span className="icon arrow"></span>
                                </span>
                                <span className="button-text">Load More</span>
                            </Button>
                    ) : ''
                }
            </div>

        </>
    )
}

export const SearchDecentarlizeExchange = () => {
    const [limit, setLimit] = useState(30);
    const [keyword, setKeyword] = useState('');
    const [filterredData, setFiltredData] = useState<MarketCoinCardData[]>([])
    const { data, isLoading, refetch } = useFetchDcenterlizeExchangeData(limit);
    const loadMore = () => {
        setLimit(limit + limit);
    };
    //       const { data: banner, isLoading: isLoadingBanner, refetch: refetchBanner } = useFetchBanner();
    //     const mainBannerimageList = Array.isArray(banner)
    // ? banner
    //   .filter(bannerimg => bannerimg.type === "mainbanner")
    //   .sort((a, b) => a.sortOrder - b.sortOrder)
    //   .map(mainbanner => mainbanner.image)
    // : [];

    const imageList = [mainbanner]; 
    const filterListData = () => {
        const lowerKeyword = keyword.toLowerCase();
        const filtrdArray = data?.data?.filter(item =>
            item?.symbol?.toLowerCase().includes(lowerKeyword)
        );
        setFiltredData(filtrdArray ?? [])
    }
    useEffect(() => {
        refetch();
    }, [limit]);
    useEffect(() => {
        filterListData()
    }, [keyword, data])
    return (
        <>
            <div className="text-center rounded-b-[30px] h-[250px] overflow-hidden" >
                <CustomBannerCarousel smallbanner images={imageList} />
            </div>
            <div className='px-3 pt-6'>
                <h1 className='text-[20px] capitalize text-white font-medium pb-4'>Decentralized Exchanges</h1>
                <TextInput type='centarlizeExchange' label='Search exchange' className='text-sm text-white' authinput onChange={(e) => setKeyword(e?.target?.value)} />
                {isLoading ? <Loader /> : <CoinListTable data={filterredData} />}
                {
                    data?.totalCount && limit < data?.totalCount ? (
                        <div className='text-center'>

                            {/* <Button text='Load more' onClick={loadMore} /> */}
                             <Button text='' className='loadmore relative' onClick={loadMore} >
                                <span className="circle" aria-hidden="true">
                                    <span className="icon arrow"></span>
                                </span>
                                <span className="button-text">Load More</span>
                            </Button>
                        </div>
                    ) : ''
                }
            </div>

        </>
    )
}
