
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import HomeIcon from "@mui/icons-material/Home";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MenuIcon from "@mui/icons-material/Menu";
import MedicationIcon from "@mui/icons-material/Medication";
import VaccinesIcon from "@mui/icons-material/Vaccines";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { LuLayoutDashboard } from "react-icons/lu";
import { HiMiniWallet } from "react-icons/hi2";
import { IoNotifications } from "react-icons/io5";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";
import Image from "next/image";
import FullLogo from "../shared/logo/FullLogo";

const menu = [
  {
    name: "Dashboard",
    icon: <LuLayoutDashboard fontSize="22" />,
    path: "/",
    children: [
      {
        name: "Activity",
        path: "/activity",
      },
      {
        name: "Traffic",
        path: "/traffic",
      },
      {
        name: "Statistics",
        path: "/statistics",
      },
    ],
  },

  {
    name: "Invoice",
    icon: <HiOutlineClipboardDocumentList fontSize="22" />,
    path: "/invoice",
    disabled: false,
  },

  {
    name: "Wallet",
    icon: <HiMiniWallet fontSize="22" />,
    path: "/wallet",
    disabled: false,
  },

  {
    name: "Notification",
    icon: <IoNotifications fontSize="22" />,
    path: "/notification",
    disabled: false,
  },
];

// SIDEBAR PROPS
interface SidebarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onClose?: () => void;
}

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen, onClose, }: SidebarProps) => {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState({ Dashboard: true,});
  
  const toggleSubmenu = (menuName: string) => {
    setOpenMenus((prev) => ({ ...prev, [menuName]: !prev[menuName as keyof typeof prev],}));
  };

  return (
    <div className={`h-screen w-full min-w-0 bg-green-700 flex flex-col transition-all duration-300 text-white overflow-hidden shadow-2xl border-r border-white/10 ${isSidebarOpen ? "w-72" : "w-20"}`}>
      
      {/* ================= LOGO ================= */}
      <div className={`flex items-center px-4 py-3 h-20 shrink-0 bg-blue-300 text-black border-b border-black/5 transition-all duration-300 ${!isSidebarOpen ? "justify-center" : "justify-between"}`}>
        {isSidebarOpen && (
          <div className="text-lg font-bold min-w-0">
            <FullLogo />
          </div>
        )}

        <button onClick={() => { if (onClose) { onClose(); } else { setIsSidebarOpen?.((prev) => !prev); }}}
          className="p-2 w-10 h-10 flex items-center justify-center rounded-xl hover:bg-black/10 active:scale-95 transition-all duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14967f]"
        >
          <MenuIcon />
        </button>
      </div>

      {/* MENU */}
      <div className="font-semibold flex-1 overflow-y-auto px-3 py-2 space-y-3">
        {menu.map((item, i) => {

          // PARENT MENU WITH CHILDREN
          if (item.children) {
            const isSubmenuOpen = openMenus[item.name as keyof typeof openMenus];

            const isParentActive = item.children.some( (child) => pathname === child.path );

            return (
              <div key={i} className="space-y-1">

                {/* PARENT MENU BUTTON */}
                <button type="button" onClick={() => toggleSubmenu(item.name)} className={` w-full flex items-center gap-3 px-2 py-2.5 rounded-xl transition-all duration-200 relative group hover:bg-white/20 ${!isSidebarOpen ? "justify-center" : "justify-between"}`}>
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 flex items-center justify-center rounded-xl shrink-0">
                      {item.icon}
                    </div>

                    {isSidebarOpen && (
                      <span className="text-30 font-medium truncate">
                        {item.name}
                      </span>
                    )}
                  </div>

                  {isSidebarOpen && (
                    <div className="shrink-0">
                      {isSubmenuOpen ? (
                        <KeyboardArrowDownIcon fontSize="small" />
                      ) : (
                        <KeyboardArrowRightIcon fontSize="small" />
                      )}
                    </div>
                  )}
                </button>

                {/* CHILD MENU ITEMS */}
                {isSubmenuOpen && isSidebarOpen && (
                  <div className="ml-5 relative space-y-1">
                    <span className="border-l-2 border-white/20 absolute left-0 top-0 bottom-4"/>
                    {item.children.map((child, idx) => {
                      const isChildActive = pathname === child.path;

                      return (
                        <Link key={idx} href={child.disabled ? "#" : child.path} onClick={(e) => { if (child.disabled) { e.preventDefault();} else { onClose?.();}}}
                          className={` flex items-center px-3 text-xs transition-all duration-200 ${ isChildActive ? "bg-yellow-100 text-[#bbfaef] font-semibold": "text-white/80  hover:text-white" } `}
                        >
                          {/* <span className="border-b-2 border-white/20 w-5 -ml-3"></span>  */}
                          <svg width="20" height="10" className="-ml-3 text-white/20">
                            <path d="M 0 0 Q 0 10 50 1" stroke="currentColor" strokeWidth="2" fill="none"/>
                          </svg>     

                          <div className="hover:bg-white/10 hover:rounded-lg pr-35 py-3 pl-3 w-50">{child.name}</div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          // NORMAL MENU
          const isUnderConstruction = item.path === "/underconstruction";
          const isActive = !isUnderConstruction && (pathname === item.path || (item.path !== "/" && pathname.startsWith(item.path + "/")));

          return (
            <Link key={i} href={item.disabled ? "#" : item.path ? item.path : "#"} onClick={(e) => { if (item.disabled) { e.preventDefault(); } else { onClose?.(); } }}
              className={` flex items-center hover:bg-white/20 gap-3 px-2 py-2.5 rounded-xl transition-all duration-200 relative group ${!isSidebarOpen ? "justify-center" : "justify-between"}`}
            >
              {isActive && (
                <span className="absolute left-0 top-2 bottom-2 w-3 bg-[#14967f] rounded-r-full" />
              )}

              <div className={`  w-9 h-9 flex items-center justify-center  rounded-xl transition-all duration-200 shrink-0 `}>
                {item.icon}
              </div>

              {isSidebarOpen && (
                <div className="flex items-center justify-between w-full min-w-0 gap-2">
                  <span className="text-[13px] font-medium truncate font-semibold">
                    {item.name}
                  </span>
                </div>
              )}
            </Link>
          );
        })}
      </div>

      {/* ================= FOOTER ================= */}
      <div className="grid grid-cols-1 border-t border-white/10 px-3 pt-1 pb-3 mb-5 shrink-0 transition-all duration-300">
        <div className="flex items-center px-2 gap-2 py-1 rounded-xl hover:bg-white/10 transition-all duration-200">
          <div className="w-10 h-10 bg-white text-[#14967f] flex items-center justify-center rounded-full font-bold shrink-0 transition-all ease-in-out duration-200 shadow-sm ring-2 ring-white/15">
            A
          </div>

          {isSidebarOpen && (
            <div className="text-sm min-w-0 flex-1">
              <p className="font-semibold text-[13px] truncate"> Admin </p>
              <p className="text-[11px] text-white/65 truncate mt-0.5"> admin@medicare.com </p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 pb-3 rounded-xl transition-all duration-300 cursor-default flex-col justify-center text-center shrink-0">
          <div className={`flex items-center justify-center overflow-hidden transition-all duration-300 ${ !isSidebarOpen ? "w-20 h-8" : "w-40 h-16" }`}>
            <Image src="/hrm_image/heartrate.svg" alt="Logo" width={0} height={0} className="relative shrink-0 w-full h-100 object-contain" loading="eager" />
          </div>

          <div className="flex flex-col items-center gap-3">
            <h2 className="flex flex-wrap items-center justify-center gap-1 text-yellow-200 text-sm tracking-wide leading-tight">
              <span>MediNexus</span>
              <span>Healthcare</span>
            </h2>

            <div className="flex items-center gap-2">
              <span className="w-5 h-px bg-emerald-300/40" />

              <h3 className="text-emerald-300/90 text-[10px] font-bold uppercase tracking-wider">
                <span>Better Care</span>
                <span className="mx-1">•</span>
                <span>Better Health</span>
              </h3>

              <span className="w-5 h-px bg-emerald-300/40" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
