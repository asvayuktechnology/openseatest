import Image from 'next/image';
import React from 'react';
// import Button from '../ui/common/input/Button';
import { DepositPackage } from "@/types/customer";
import { Logo, mthtImage } from '@/config/constants';
interface StakingCardProps {
  logoUrl?: string;
  companyName?: string;
  status: string;
  amount: number | string;
  date: string;
  time: string;
}

type StakingPackageCardProps = DepositPackage & {
  handdePurchnage: (packageId: string) => void;
};

const StakingCard: React.FC<StakingCardProps> = ({
  logoUrl,
  status,
  amount,
  date,
  time,
}) => {
  return (
    <div className="bg-[linear-gradient(135deg,_#3f62c0,_#5377d7)] text-white p-4 pr-2 rounded-md relative">
      <div className="flex items-center justify-between mt-3 mb-1">
        <div className="stakename flex items-center gap-2">
          <Image
            src={logoUrl && logoUrl != '' ? logoUrl : mthtImage}
            width={40}
            height={40}
            alt='img'
            priority
          />
          <span className="text-lg text-white">MTHT</span>
        </div>
        <div className="text-end">
          <div className={`status p-0.5 px-4 text-[9px] ${status === 'expired' ? 'bg-[#d13e5f] ' : 'bg-[#12a8cc] '} rounded-full mb-2 w-fit ms-auto absolute top-1 right-2 capitalize`}>
            {status}
          </div>
          <div className="stakingamt text-lg font-medium self-end tracking-wider">
            {amount}
          </div>
          <div className="datentime flex items-center gap-8 absolute bottom-0.5 right-2.5 text-gray-300">
            <div className="text-[9px] date">{date}</div>
            <div className="text-[9px] time">{time}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const StakingPackageCard: React.FC<StakingPackageCardProps> = (props: StakingPackageCardProps) => {
  return (
    <div className="bg-[linear-gradient(135deg,_#3f62c0,_#5377d7)] text-white p-4  pr-1 rounded-md relative">
      <div className="flex items-center justify-between mt-3 mb-1">
        <div className="stakename flex items-center gap-2">
          <Image
            src={Logo}
            width={40}
            height={40}
            alt={`${props?.packageName} Logo`}
            priority
          />
          <span className="text-lg text-white">{props?.packageName}</span>
        </div>
        <div className="text-end">
          <div onClick={props?.handdePurchnage ? () => props?.handdePurchnage(props?._id) : () => { }} className="status p-0.5 px-4  text-xs bg-teal-500 rounded-full mb-2 w-fit ms-auto absolute top-1 right-4 cursor-pointer">
            Purchase
          </div>
          <div className="stakingamt text-2xl font-medium self-end tracking-wider">
            {props?.depositAmount}
          </div>
          <div className="datentime flex items-center gap-10 absolute bottom-0.5 right-5">
            <div className="text-xs date">Daily reward {props?.dailyReward}</div>
            <div className="text-xs time">Maximum reward expiryDays {props?.maximumRewardExpiryDays}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default StakingCard;
