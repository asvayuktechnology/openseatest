"use client"
import React, { useEffect } from 'react'
import HomeLayout from '@/components/layouts/HomeLayout'
import TileCarousel from '@/components/ui/common/TileCarousel';
import { useFetchNftData } from "@/services/cryptoService";
import Loader from '@/components/ui/common/Loader';
const NftList = () => {
const staticImageData = [
  // Tiles 1 - 6
  [
    "/nft/7c968bade1414b10fb5fd77d7c82e565.avif",
    "/nft/7c968bade1414b10fb5fd77d7c82e565.avif"
  ],
  [
    "/nft/53L422-5QSOKOaWTu3-EWZkymYoyFo6L60AnxPXqz4rNgX1-E162tIljSyVOa3hyVACvJNGdih4lFummnHPx-1Fa.avif",
    "/nft/53L422-5QSOKOaWTu3-EWZkymYoyFo6L60AnxPXqz4rNgX1-E162tIljSyVOa3hyVACvJNGdih4lFummnHPx-1Fa.avif"
  ],
  [
    "/nft/649289b91d3d0cefccfe6b9c7f83f471.avif",
    "/nft/649289b91d3d0cefccfe6b9c7f83f471.avif"
  ],
  [
    "/nft/e663a85a2900fdd4bfe8f34a444b72d3.avif",
    "/nft/e663a85a2900fdd4bfe8f34a444b72d3.avif"
  ],
  [
    "/nft/fd5e8fa6bb4e39cddcdb4c9a0b685c5e.avif",
    "/nft/fd5e8fa6bb4e39cddcdb4c9a0b685c5e.avif"
  ],
  [
    "/nft/H8jOCJuQokNqGBpkBN5wk1oZwO7LM8bNnrHCaekV2nKjnCqw6UB5oaH8XyNeBDj6bA_n1mjejzhFQUP3O1NfjFLHr3FOaeHcTOOT.avif",
    "/nft/H8jOCJuQokNqGBpkBN5wk1oZwO7LM8bNnrHCaekV2nKjnCqw6UB5oaH8XyNeBDj6bA_n1mjejzhFQUP3O1NfjFLHr3FOaeHcTOOT.avif"
  ],

  // Tiles 7 - 16
  [
    "/nft/icon.png",
    "/nft/icon.png"
  ],
  [
    "/nft/hc+nPcLmWxs_DW99DlBQ42k40ZoyYV5.gif",
    "/nft/hc+nPcLmWxs_DW99DlBQ42k40ZoyYV5.gif"
  ],
  [
    "/nft/492e1e9573fe567735cf676364772570.avif",
    "/nft/492e1e9573fe567735cf676364772570.avif"
  ],
  [
    "/nft/icon1.png",
    "/nft/icon1.png"
  ],
  [
    "/nft/z9JRSpLYGu7+CZo.png",
    "/nft/z9JRSpLYGu7+CZo.png"
  ],
  [
    "/nft/yNi-XdGxsgQCPpqSio4o31ygAV6wURdIdInWRcFIl46UjUQ1eV7BEndGe8L661OoG-clRi7EgInLX4LPu9Jfw4fq0bnVYHqg7RFi.avif",
    "/nft/yNi-XdGxsgQCPpqSio4o31ygAV6wURdIdInWRcFIl46UjUQ1eV7BEndGe8L661OoG-clRi7EgInLX4LPu9Jfw4fq0bnVYHqg7RFi.avif"
  ],
  [
    "/nft/RrCR2EKxJnu_JoadezfSwRBFeiYexn54OwWyAtGdCfZpfvwmjlxiqrajlOrIJ1ri9SRnc6P-UxW9_saOFwp69vUDcxxr_Wr2S_YXjqc.avif",
    "/nft/RrCR2EKxJnu_JoadezfSwRBFeiYexn54OwWyAtGdCfZpfvwmjlxiqrajlOrIJ1ri9SRnc6P-UxW9_saOFwp69vUDcxxr_Wr2S_YXjqc.avif"
  ],
  [
    "/nft/7ed181433ee09174f09a0e31b563d313.png",
    "/nft/7ed181433ee09174f09a0e31b563d313.png"
  ],
  [
    "/nft/xVyUwQMXGvCha3V8UQ1laIx5tfwpmR76Bu1L0oaNKHfxz0FS_t5Y6wRlXBTFqZNlGb0ixL4_TSifMtjQUgv25ZPuTHaFVNitFGf4Dw.avif",
    "/nft/xVyUwQMXGvCha3V8UQ1laIx5tfwpmR76Bu1L0oaNKHfxz0FS_t5Y6wRlXBTFqZNlGb0ixL4_TSifMtjQUgv25ZPuTHaFVNitFGf4Dw.avif"
  ],
  [
    "/nft/29bbdeef902a3f8e4d7ffd408cb0405e.avif",
    "/nft/29bbdeef902a3f8e4d7ffd408cb0405e.avif"
  ]
];


  const { data, isLoading, refetch } = useFetchNftData(30)
  const tileWidths = ['md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-2/6 w-2/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-2/6 w-2/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3', 'md:w-1/6 w-1/3'];
  useEffect(() => {
    refetch();
  }, []);
  return (
    <div className="flex flex-wrap justify-center lg:flex-wrap mt-6 ">
      {staticImageData?.map((images, index) => (
        <div key={index} className={`lg:h-[155px] md:h-[125px] h-auto min-w-[105px] px-2 py-.5 mb-4 ${tileWidths[index] ?? 'w-1/6'}`}>
          <TileCarousel images={images} />
        </div>
      ))}
    </div>
  )
}
export default function page() {
  return (
    <HomeLayout>
      <NftList />
    </HomeLayout>
  )
}
