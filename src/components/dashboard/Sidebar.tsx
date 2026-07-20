"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/app/providers";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import {
  FiHome,
  FiCalendar,
  FiShield,
  FiMapPin,
  FiImage,
  FiSettings,
  FiLogOut,
  FiUserCheck,
  FiGrid,
} from "react-icons/fi";

const baseMenuItems = [
  { icon: FiHome, label: "الرئيسية", path: "/dashboard" },
  { icon: FiCalendar, label: "جدول المناوبات", path: "/dashboard/manawibat" },
  { icon: FiShield, label: "صمود", path: "/dashboard/samood" },
  { icon: FiGrid, label: "متابعة البلديات", path: "/dashboard/municipalities" },
  { icon: FiMapPin, label: "البلاغات والخريطة", path: "/dashboard/balaghat" },
  { icon: FiImage, label: "المركز والفرضيات", path: "/dashboard/gallery" },
  { icon: FiSettings, label: "الإعدادات", path: "/dashboard/settings" },
];

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}

export default function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  const pathname = usePathname();
  const { profile, isAdmin, logout } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const menuItems = isAdmin
    ? [...baseMenuItems, { icon: FiUserCheck, label: "لوحة الأدمن", path: "/dashboard/admin" }]
    : baseMenuItems;

  const handleLogout = () => {
    logout();
    toast.success("تم تسجيل الخروج");
    router.push("/");
  };

  return (
    <>
      <aside
        className={`sidebar ${collapsed ? "sidebar--collapsed" : "sidebar--open"}`}
      >
        <div className="sidebar__header">
          <div className="w-9 h-9 rounded-lg bg-[#8E0E00]/20 border border-[#8E0E00]/30 flex items-center justify-center flex-shrink-0">
            <FiShield className="text-[#8E0E00] text-sm" />
          </div>
          <div className="overflow-hidden">
            <h2 className="font-bold text-sm text-white truncate">منصة القيادة والتحكم</h2>
            <p className="text-[10px] text-gray-400 truncate">مركز إدارة الأزمات والطوارئ</p>
          </div>
        </div>

        <nav className="sidebar__nav">
          {menuItems.map((item) => {
            const isActive = pathname === item.path || (item.path !== "/dashboard" && pathname.startsWith(item.path));
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`sidebar__link ${isActive ? "sidebar__link--active" : ""}`}
                onClick={() => { if (window.innerWidth < 768) setCollapsed(true); }}
              >
                <Icon className="sidebar__link-icon" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar__footer">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white/[0.04] mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-500 to-gray-700 flex items-center justify-center text-white text-sm font-bold">
              {profile?.username?.[0] || "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{profile?.username || "مستخدم"}</p>
              <p className="text-xs text-gray-400">
                {isAdmin ? (
                  <span className="text-status-success font-medium">أدمن</span>
                ) : (
                  "مستخدم"
                )}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-gray-400 hover:text-status-danger hover:bg-status-danger/10 transition-all"
          >
            <FiLogOut className="text-sm" />
            <span className="text-sm">تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      <AnimatePresence>
        {mounted && !collapsed && typeof window !== "undefined" && window.innerWidth < 768 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 z-40 md:hidden"
            onClick={() => setCollapsed(true)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
