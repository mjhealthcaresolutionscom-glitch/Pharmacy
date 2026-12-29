"use client";

import Link from "next/link";
import { HiMiniWallet, HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { IoNotifications, IoSettingsSharp } from "react-icons/io5";
import { useState } from "react";

const AccountSidebar = [
    {
        name: "Profile Setting",
        icon: <HiOutlineClipboardDocumentList fontSize="22" />,
        path: "/pharmacy/setting/profilesetting",
        disabled: false,
    },
    
    {
        name: "Change Password",
        icon: <HiMiniWallet fontSize="22" />,
        path: "/pharmacy/setting//changepassword",
        disabled: false,
    },
    
    {
        name: "Prescription",
        icon: <IoNotifications fontSize="22" />,
        path: "/pharmacy/setting//prescription",
        disabled: false,
    },

    {
        name: "Inventory Preference",
        icon: <IoSettingsSharp fontSize="22" />,
        path: "/pharmacy/setting/inventorypreference",
        disabled: false,
    },
    
    {
        name: "Printer Setting",
        icon: <IoSettingsSharp fontSize="22" />,
        path: "/pharmacy/setting/printersetting",
        disabled: false,
    },

    {
        name: "Notifications",
        icon: <IoSettingsSharp fontSize="22" />,
        path: "/pharmacy/setting/notification",
        disabled: false,
    },

    {
        name: "Security",
        icon: <IoSettingsSharp fontSize="22" />,
        path: "/pharmacy/setting/security",
        disabled: false,
    },

    {
        name: "Logout",
        icon: <IoSettingsSharp fontSize="22" />,
        path: "#",
        disabled: false,
    },
];

export const SettingSidebar = () => {
    const [borderActive, setBorderActive] = useState(null);
    return (
    <>
        <div className="h-190 min-w-70 flex flex-col transition-all duration-300 text-gray-700 overflow-hidden shadow-2xl border-r border-white/10">

            {/* MENU */}
            <div className="font-semibold flex-1 overflow-y-auto px-3 py-2 pt-9 space-y-3">

                {AccountSidebar.map((item, i) => (
                    <Link key={i} href={item.disabled ? "#" : item.path} onClick={(e) => { if (item.disabled) { e.preventDefault();} setBorderActive(i)}}
                        className={`flex items-center hover:bg-white/20 gap-3 px-2 mt-5 py-1 rounded-lg transition-all duration-200 relative group justify-between ${borderActive === i ? "border-2 border-gray-300" : "border-2 border-transparent"}`}
                    >
                        <div className="w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-200 shrink-0">
                            {item.icon}
                        </div>

                        <div className="flex items-center justify-between w-full min-w-0 gap-2">
                            <span className="text-[13px] truncate font-semibold">
                            {item.name}
                            </span>
                        </div>
                    </Link>
                ))}
            </div>            
        </div>
        </>
    );
};
