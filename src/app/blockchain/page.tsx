"use client"
import React, { useEffect } from 'react'
import HomeLayout from '@/components/layouts/HomeLayout'
import TileCarousel from '@/components/ui/common/TileCarousel';
import { useFetchBlockchainData } from "@/services/cryptoService";
import Loader from '@/components/ui/common/Loader';

const ChainList = () => {
  const staticImageDataBlockchains = [
  // Top Row
  [
    "/blockchains/BC1.png",
    "/blockchains/BC2.png"
  ],
  [
    "/blockchains/BC3.png",
    "/blockchains/BC4.png"
  ],
  [
    "/blockchains/BC5.png",
    "/blockchains/BC6.png"
  ],
  [
    "/blockchains/BC7.png",
    "/blockchains/BC8.png"
  ],
  [
    "/blockchains/BC9.png",
    "/blockchains/BC10.png"
  ],
  [
    "/blockchains/BC11.png",
    "/blockchains/BC12.png"
  ],

  // Middle Row
  [
    "/blockchains/BC13.png",
    "/blockchains/BC14.png"
  ],
  [
    "/blockchains/BC15.png",
    "/blockchains/BC16.png"
  ],
  [
    "/blockchains/BC17.png",
    "/blockchains/BC18.png"
  ],
  [
    "/blockchains/BC19.png",
    "/blockchains/BC20.png"
  ],

  // Bottom Row
  [
    "/blockchains/BC21.png",
    "/blockchains/BC22.png"
  ],
  [
    "/blockchains/BC23.png",
    "/blockchains/BC24.png"
  ],
  [
    "/blockchains/BC25.png",
    "/blockchains/BC26.png"
  ],
  [
    "/blockchains/BC27.png",
    "/blockchains/BC28.png"
  ],
  [
    "/blockchains/BC29.png",
    "/blockchains/BC30.png"
  ],
  [
    "/blockchains/BC31.png",
    "/blockchains/BC32.png"
  ]
];

  const { data, isLoading, refetch } = useFetchBlockchainData(200)
  const tileWidths = ['md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-2/6 w-2/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-2/6 w-2/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3'];
  useEffect(() => {
    refetch();
  }, [])
  return (
    <div className="flex flex-wrap justify-center lg:flex-wrap border-5 border-black">
      {staticImageDataBlockchains?.map((images, index) => (
        <div key={index} className={`lg:h-[150px] h-auto min-w-[105px]     ${tileWidths[index] ?? 'w-1/6'} border-black border-10`}>
          <TileCarousel images={images} shadow={""} />
        </div>
      ))}
    </div>
  )
};

export default function page() {
  return (
    <HomeLayout>
      <ChainList />
    </HomeLayout>
  )
}
