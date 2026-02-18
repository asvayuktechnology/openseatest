import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';
import { IoIosSearch } from 'react-icons/io';
import { FaPowerOff, FaRegUser } from "react-icons/fa6";
import { AiOutlineUser } from 'react-icons/ai';
import ProfileDropdown from './ProfileDropdown';
import Cookies from 'js-cookie';
import NotificationDropdown from './NotificationDropdown';
import { useAuth } from '@/hooks/useAuth';
import logo from "../../../public/images/logo.svg";
import { LogoutModal } from '../ui/common/Modal';
import { usePathname } from 'next/navigation';

export default function HomeHeader() {
  const authStatus = useAuth();
  const [showSearch, setShowSearch] = useState(false);
  const pathname = usePathname();
  const handleLogout = () => {
    Cookies.remove('authToken')
    authStatus.setIsLoggedIn(false)
    window.location.href = '/login';
  };
  const [showLogoutModal, setShowLogoutmodal] = useState(false)
  return (
    <div className="header w-full px-4 py-2  shadow-sm bg-[#bdcadf]">
      <div className="flex items-center justify-between">
        <Link href="/">
          <Image
            src={logo}
            width={65}
            alt="logo"
            priority
          />
        </Link>

        <div className="flex items-center gap-4">
          {showSearch && (
            <input placeholder='Search' className='w-[120px] md:w-[200px] lg:w-56 xl:lg:w-56  h-10 rounded-full border-2 border-blue-500 px-4 focus:outline-none placeholder:text-black text-sm' />
          )}
          {authStatus.isLoggedIn && (<span className='cursor-pointer' onClick={() => setShowSearch(!showSearch)}><IoIosSearch size={30} /></span>)}
          {authStatus.isLoggedIn && pathname !== '/user/notification' && (
  <NotificationDropdown />
)}
          {authStatus?.isLoggedIn ? (
            <ProfileDropdown handleLogout={handleLogout} />
          ) : (
            <Link href="/login">
              <span className="text-gray-600 text-xl">
                <FaRegUser className='text-[22px]' />
              </span>
            </Link>
          )}
          {authStatus.isLoggedIn && (
            <span className='cursor-pointer' onClick={() => setShowLogoutmodal(!showLogoutModal)}>
              <FaPowerOff size={20} color='red' />
            </span>
          )}
        </div>
      </div>
      <LogoutModal isOpen={showLogoutModal} onClose={() => setShowLogoutmodal(!showLogoutModal)} handleLogout={handleLogout} />
    </div>
  );
}
