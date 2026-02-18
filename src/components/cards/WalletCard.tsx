'use client';
import Image, { StaticImageData } from 'next/image';
import React from 'react';

interface WalletCardProps {
  title: string;
  amount?: number
  unit?: string;
  imgsrc: string | StaticImageData;
  gradient?: string;
  wallet?: number
}

const WalletCard: React.FC<WalletCardProps> = ({
  title,
  amount,
  unit = 'MTHT',
  imgsrc,
  gradient = 'bg-[linear-gradient(135deg,_#3f62c0,_#5377d7)]',
  wallet
}) => {
  return (
    <div className={`walletcardwrapper rounded-md border-b-[1px] border-b-[#bddaff47] text-white  p-4 flex items-center gap-4 min-h-[85px]`}>
      <div className="w-10 h-10">
        <Image src={imgsrc} alt='imgI' />
      </div>
      <div className='flex w-full items-center justify-between'>
        <h4 className="text-[16px] font-medium">{title}</h4>
        <div className='text-end flex flex-col gap-0'>

          <h2 className="md:text-lg text-[18px] font-semibold mb-0">
            {wallet?.toFixed(2) ?? 0} 
            {/* <span className="text-sm">{unit}</span> */}
          </h2>
          <span className="sm:text-sm text-[12px] font-medium text-slate-300 -mt-1">$ {amount?.toFixed(2) ?? 0}</span>
        </div>
      </div>
    </div>
  );
};

export default WalletCard;
