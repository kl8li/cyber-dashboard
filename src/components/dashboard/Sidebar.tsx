"use client";

import { useState } from "react";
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
} from "react-icons/fi";

const baseMenuItems = [
  { icon: FiHome, label: "الرئيسية", path: "/dashboard" },
  { icon: FiCalendar, label: "جدول المناوبات", path: "/dashboard/manawibat" },
  { icon: FiShield, label: "صمود", path: "/dashboard/samood" },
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
      <motion.aside
        initial={{ x: 280 }}
        animate={{ x: collapsed ? -280 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 right-0 h-full w-[280px] z-50 md:relative md:translate-x-0"
        style={{ x: collapsed ? -280 : 0 }}
      >
        <div className="h-full bg-white border-l border-gray-200 flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                <FiShield className="text-white text-lg" />
              </div>
              <div className="overflow-hidden">
                <h2 className="font-bold text-sm text-gray-900 truncate">منصة القيادة والتحكم</h2>
                <p className="text-[10px] text-gray-500 truncate">مركز إدارة الأزمات والطوارئ</p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menuItems.map((item, index) => {
              const isActive = pathname === item.path;
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                      isActive
                        ? "bg-gradient-to-l from-cyan-400/10 to-blue-500/10 border border-cyan-400/30 text-cyan-600"
                        : "text-gray-500 hover:text-gray-900 hover:bg-gray-100 border border-transparent"
                    }`}
                    onClick={() => setCollapsed(true)}
                  >
                    <Icon className={`text-xl ${isActive ? "text-cyan-600" : ""}`} />
                    <span className="text-sm font-medium">{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="mr-auto w-1.5 h-1.5 rounded-full bg-cyan-500"
                      />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* User & Logout */}
          <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 mb-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold">
                {profile?.username?.[0] || "U"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{profile?.username || "مستخدم"}</p>
                <p className="text-xs text-gray-500">
                  {isAdmin ? (
                    <span className="text-cyan-600 font-medium">أدمن</span>
                  ) : (
                    <span className="text-emerald-600 font-medium">مستخدم</span>
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all border border-transparent hover:border-red-200"
            >
              <FiLogOut className="text-xl" />
              <span className="text-sm">تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setCollapsed(true)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
