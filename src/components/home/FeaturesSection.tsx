"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import BannerCarousel from "../ui/BannerCarousel";
import mainbanner from "../../../public/images/mainbanner.jpg";
import mainbanner2 from "../../../public/images/mainbanner2.jpg";

// Type for a single banner
type Banner = {
  _id: string;
  image: string;
  type: string;
  position: "left" | "right";
  sortOrder: number;
  createdAt?: string;
};

// Props type for the component
interface FeaturesSectionProps {
  miniBanners: Banner[];
}

export default function FeaturesSection({ miniBanners }: FeaturesSectionProps) {
  const groupedBanners: Record<"left" | "right", string[]> = {
    left: [],
    right: [],
  };

  if (Array.isArray(miniBanners)) {
    miniBanners
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .forEach((banner) => {
        if (banner.position === "left" || banner.position === "right") {
          groupedBanners[banner.position].push(banner.image);
        }
      });
  }

  const imageList: (string | StaticImageData)[] = [mainbanner, mainbanner2];

  return (
    <div className="px-4 sm:my-7 my-5">
      {/* Round Icons Grid */}
      <div className="text-white grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 sm:gap-4 gap-x-4 sm:py-4 rounded-xl mb-7">
        {[
          {
            src: "/images/market.svg",
            label: "Openseacap Market",
            href: "/market",
          },
          {
            src: "/images/centralized.svg",
            label: "Centralized Exchange",
            href: "/centralizedexchange",
          },
          {
            src: "/images/decentralized.svg",
            label: "De-Cent Exchange",
            href: "/decentralizedexchange",
          },
          { src: "/images/nft.svg", label: "NFT", href: "/nft" },
          {
            src: "/images/blockchain.svg",
            label: "Blockchain",
            href: "/blockchain",
          },
          { src: "/images/wallet.svg", label: "Wallet", href: "/wallet" },
        ].map((item, idx) => (
          <Link href={item.href} key={idx} className="text-center mb-3">
            <div className="flex flex-col items-center">
              <div className="relative mb-0 rounded-xl sm:p-8 p-5 w-[50px] h-[50px]">
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className="rounded-md object-contain"
                />
              </div>
              <div className="md:text-sm text-[14px] font-normal leading-tight text-center max-w-[75%] mx-auto">
                {item.label.includes("<br />") ? (
                  <span dangerouslySetInnerHTML={{ __html: item.label }} />
                ) : (
                  item.label
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4">
        {(["left", "right"] as const).map((position) => (
          <div
            key={position}
            className="relative w-full h-[200px] rounded-lg overflow-hidden"
          >
            <BannerCarousel
              notbanner
              disableRounded
              images={groupedBanners[position]}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
