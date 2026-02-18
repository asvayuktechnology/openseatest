import React from 'react'
// import { FaRegArrowAltCircleUp, FaInfoCircle } from 'react-icons/fa';
import Link from 'next/link';
import HoverTooltip from '../ui/common/HoverTooltip';
import infoicon from "../../../public/images/xclamation.webp"
import Image from 'next/image';
interface CardProps {
  title: string;
  reward: number | string;
  rewardAmount: number | string;
  href?: string;
  tooltext: string;
  cardbg:string
}

const Card: React.FC<CardProps> = ({ title, reward, rewardAmount, href ,tooltext,cardbg }) => {
  
  return (
    <Link href={href ?? '#'}>
      <div className=" text-white p-2.5 lg:px-7 px-3 rounded-md min-h-[100px] relative" >
        <div className="cardtitle mb-1 sm:text-sm text-[10px] font-light tracking-wider">
          {title}
        </div>
        <div className="amtnprofit flex items-center justify-between">
          <div className="amount lg:text-3xl text-md font-semibold">
            {reward} <span className='sm:text-[12px] text-[10px]  font-normal'>MTHT</span> 
            <p className='text-[11px] text-[#c9cde0] font-normal mb-0'>
              ${rewardAmount}
            </p>
          </div>
          <Link href={"/user/mystaking"} className='flex items-start absolute right-2 top-2'>
            <HoverTooltip text={tooltext}>
              <Image src={infoicon} width={22} height={22} alt='' />
            </HoverTooltip>
          </Link>
        </div>
        <img src={cardbg} alt="" className='absolute right-2 bottom-1 w-[55px] invert' />
      </div>
    </Link>
  )
}

export default Card
