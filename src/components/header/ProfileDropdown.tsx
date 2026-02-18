import React, { useState, useRef, useEffect } from "react";
import { AiOutlineUser } from 'react-icons/ai';
import Link from "next/link";
import Avatar from "../ui/common/Avtar";
import { AppMenus } from "@/config/constants";
type Props = {
    userImage?: string;
    handleLogout?: () => void;
}
const ProfileDropdown: React.FC<Props> = (props: Props) => {
    const { userImage } = props;
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    return (
        <div className="relative inline-block text-left" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-10 h-10 rounded-full border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 flex items-center justify-center cursor-pointer"
            >
                <Avatar image={userImage} size={30} />
            </button>

            {isOpen && (
                <div className="absolute right-0 w-48 bg-[#bdcadf]  rounded-[8px] shadow-lg z-50 p-3 px-0 mt-3">
                    {AppMenus?.all?.map((item, key) => (
                        <Link
                            key={key}
                            href={item?.href}
                            className="block px-7 py-2 text-sm text-gray-800  hover:bg-[#11176bcc] hover:text-white"
                        >
                            {item?.name}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProfileDropdown;
