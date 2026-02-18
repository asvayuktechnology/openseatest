import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
export default function HomeFooter() {
  const authStatus = useAuth();
  const menuItems = [
    { icon: '/images/home.svg', label: 'Home', link: '/' },
    { icon: '/images/wallet2.svg', label: 'Wallet', link: authStatus?.isLoggedIn ? '/user/wallet' : 'wallet' },
    { icon: '/images/news2.svg', label: 'News', link: '/news' },
    { icon: '/images/profile.svg', label: 'Profile', link: '/user/profile' }
  ];

  return (
    <footer className="fixed bottom-5 left-0 right-0 z-[999] max-w-[600px] w-[90%] mx-auto px-4  bg-gradient-to-r from-[#3d44c1] via-[#4444fc] to-[#3d44c1] text-white rounded-full shadow-[1px_2px_32px_5px_rgba(0,0,0,0.3)] text-[13px] font-semibold leading-none py-2">
      <div className="flex justify-around w-[90%] mx-auto">
        {menuItems.map((item, index) => (
          <Link href={item.link} key={index}>
            <div className="flex flex-col items-center hover:text-gray-100">
              <Image
                src={item.icon}
                width={30}
                height={30}
                alt={item.label}
                className="mb-1"
              />
              <small className='text-[13px]'>{item.label}</small>
            </div>
          </Link>
        ))}
      </div>
    </footer>
  );
}
