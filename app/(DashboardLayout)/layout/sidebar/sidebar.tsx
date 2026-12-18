"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Children, useState } from "react";

import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PaymentsIcon from "@mui/icons-material/Payments";
import SettingsIcon from "@mui/icons-material/Settings";
import MenuIcon from "@mui/icons-material/Menu";
import ScienceIcon from "@mui/icons-material/Science";
import MedicationIcon from "@mui/icons-material/Medication";
import VaccinesIcon from "@mui/icons-material/Vaccines";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import Image from "next/image";
import FullLogo from "../shared/logo/FullLogo";
import path from "path";
import { ChevronLeft } from "lucide-react";

const menu = [
  {
    name: "Pharmacy Dashboard",
    icon: <HomeIcon fontSize="medium" />,
    path: "/",
    disabled: false,
  },

  {
    name: "Medicine Inventory",
    icon: <MedicationIcon fontSize="medium" />,
    path: "/pharmacy/medicines",
    disabled: false,
  },

  {
    name: "Stock Adjust",
    icon: <LocalHospitalIcon fontSize="medium" />,
    path: "/pharmacy/stockAdjust",
    disabled: false,
  },

  {
    name: "Expiry Alert",
    icon: <VaccinesIcon fontSize="medium" />,
    path: "/pharmacy/expiryAlert",
    disabled: false,
  },

  {
    name: "Purchase Order",
    icon: <PaymentsIcon fontSize="medium" />,
    path: "/pharmacy/purchaseOrder",
    disabled: false,
  },

  {
    name: "Prescriptions",
    icon: <ScienceIcon fontSize="medium" />,
    path: "/pharmacy/prescriptions",
    disabled: false,
  },

  {
    name: "Transfer Order",
    icon: <LocalHospitalIcon fontSize="medium" />,
    path: "/pharmacy/transferOrder",
    disabled: false,
  },

  {
    name: "Suppliers",
    icon: <PeopleIcon fontSize="medium" />,
    path: "/pharmacy/suppliers",
    disabled: false,
  },

  {
    name: "Order History",
    icon: <CalendarMonthIcon fontSize="medium" />,
    path: "/pharmacy/orderHistory",
    disabled: false,
  },

  {
    name: "Sales & Billing",
    icon: <AccountBalanceWalletIcon fontSize="medium" />,
    path: "/pharmacy/salesbilling",
    disabled: false,
  },

  {
    name: "Settings",
    icon: <SettingsIcon fontSize="medium" />,
    path: "/pharmacy/settings",
    disabled: false,
  },
];

// ================= SIDEBAR PROPS =================
interface SidebarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onClose?: () => void;
}

const Sidebar = ({
  isSidebarOpen,
  setIsSidebarOpen,
  onClose,
}: SidebarProps) => {
  const pathname = usePathname();

  const [openMenus, setOpenMenus] = useState({
    Pharmacy: false,
    Setting: false,
  });

  const toggleSubmenu = (menuName: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menuName]: !prev[menuName as keyof typeof prev],
    }));
  };

  return (
    <div
      className={`h-screen w-full min-w-0 flex flex-col transition-all duration-300 text-white overflow-hidden shadow-2xl border-r border-white/10
        ${isSidebarOpen ? "w-72" : "w-20"}`}
      style={{ backgroundColor: "rgb(45, 113, 180)" }}
    >
      {/* ================= LOGO ================= */}
      <div
        className={`flex items-center px-4 py-3 h-[76px] shrink-0 bg-blue-300 text-black border-b border-black/5 transition-all duration-300
        ${!isSidebarOpen ? "justify-center" : "justify-between"}`}
      >
        {isSidebarOpen && (
          <div className="text-lg font-bold min-w-0">
            <FullLogo />
          </div>
        )}

        <button
          onClick={() => {
            if (onClose) {
              onClose();
            } else {
              setIsSidebarOpen?.((prev) => !prev);
            }
          }}
          className="p-2 w-10 h-10 flex items-center justify-center rounded-xl hover:bg-black/10 active:scale-95 transition-all duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14967f]"
        >
          <MenuIcon />
        </button>
      </div>

      {/* ================= MENU ================= */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-[3px] sidebar-scroll font-semibold">
        {menu.map((item, i) => {
          // ================= NORMAL MENU =================
          const isUnderConstruction = item.path === "/underconstruction";

          const isActive =
            !isUnderConstruction &&
            (pathname === item.path || pathname.startsWith(item.path + "/"));

          return (
            <Link
              key={i}
              href={item.disabled ? "#" : item.path ? item.path : "#"}
              onClick={(e) => {
                if (item.disabled) e.preventDefault();
              }}
              className={`flex items-center gap-3 px-2 py-2.5 rounded-xl transition-all duration-200 relative group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40
              ${!isSidebarOpen ? "justify-center" : "justify-between"}
              ${isActive ? "bg-yellow-100 text-[#14967f] font-semibold shadow-md" : "text-white/90 hover:bg-white/10 hover:translate-x-0.5"}`}
            >
              {isActive && (
                <span className="absolute left-0 top-2 bottom-2 w-[3px] bg-[#14967f] rounded-r-full" />
              )}

              <div
                className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-200 shrink-0
              ${isActive ? "bg-[#14967f]/10" : "group-hover:bg-white/10 group-hover:scale-105"}`}
              >
                {item.icon}
              </div>

              {isSidebarOpen && (
                <div className="flex items-center justify-between w-full min-w-0 gap-2">
                  <span className="text-[13px] font-medium truncate font-semibold">
                    {item.name}
                  </span>

                  {/* {item.disabled && (
                    <span className="text-[10px] bg-white/40 px-2 py-0.5 rounded-full shrink-0">
                      Soon
                    </span>
                  )} */}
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
              <p className="font-semibold text-[13px] truncate">Admin</p>

              <p className="text-[11px] text-white/65 truncate mt-0.5">
                admin@medicare.com
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 pb-3 rounded-xl transition-all duration-300 cursor-default flex-col justify-center text-center shrink-0">
          <div
            className={`flex items-center justify-center overflow-hidden transition-all duration-300 ${!isSidebarOpen ? "w-20 h-8" : "w-40 h-16"}`}
          >
            <Image
              src="/hrm_image/heartrate.svg"
              alt="Logo"
              width={0}
              height={0}
              className="relative shrink-0 w-full h-100 object-contain"
              loading="eager"
            />
          </div>

          {/* {isSidebarOpen && ( */}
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
          {/* )} */}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
