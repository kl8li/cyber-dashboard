"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@/app/providers";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import {
  FiBell,
  FiSearch,
  FiLogOut,
  FiUserCheck,
  FiChevronDown,
  FiMenu,
} from "react-icons/fi";
import Logo from "@/components/Logo";

interface NavbarProps {
  onMenuToggle?: () => void;
}

export default function Navbar({ onMenuToggle }: NavbarProps) {
  const { user, profile, logout, isAdmin } = useAuth();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const handleLogout = async () => {
    await logout();
    toast.success("تم تسجيل الخروج");
    router.push("/");
  };

  const displayName = profile?.username || user?.email?.split("@")[0] || "مستخدم";

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <header className="navbar">
      <div className="flex items-center justify-between w-full gap-3">
        {/* Left: Hamburger + Logo */}
        <div className="flex items-center gap-2">
          <button
            onClick={onMenuToggle}
            className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-white/[0.06] text-gray-400 hover:text-white transition-all"
            aria-label="القائمة"
          >
            <FiMenu className="text-lg" />
          </button>
          <div className="hidden md:block">
            <Logo size="sm" />
          </div>
        </div>

        {/* Search */}
        <div ref={searchRef} className="relative flex items-center">
          <div
            className={`flex items-center transition-all duration-200 overflow-hidden ${
              searchOpen ? "w-56 md:w-72" : "w-9"
            }`}
          >
            <input
              ref={searchInputRef}
              type="search"
              placeholder="بحث..."
              aria-label="بحث"
              className="w-full px-3 py-1.5 bg-white/[0.06] border border-white/[0.1] rounded-lg text-sm text-white outline-none transition-all duration-200 placeholder:text-gray-500"
              onKeyDown={(e) => e.key === "Escape" && setSearchOpen(false)}
            />
          </div>
          <button
            className={`flex items-center justify-center w-9 h-9 rounded-lg hover:bg-white/[0.06] text-gray-400 hover:text-white transition-all ${
              searchOpen ? "mr-1" : ""
            }`}
            aria-label="بحث"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              if (!searchOpen) {
                setTimeout(() => searchInputRef.current?.focus(), 150);
              }
            }}
          >
            <FiSearch className="text-lg" />
          </button>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-2">
          {isAdmin && (
            <Link
              href="/dashboard/admin"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-status-success/20 text-status-success text-xs font-bold hover:bg-status-success/10 transition-all"
            >
              <FiUserCheck className="text-sm" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          )}

          <button className="btn-icon relative">
            <FiBell className="text-sm" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-status-danger" />
          </button>

          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/[0.06] transition-all"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-500 to-gray-700 flex items-center justify-center text-white text-xs font-bold">
                {displayName?.[0] || "U"}
              </div>
              <div className="hidden md:block text-right">
                <p className="text-sm font-medium text-white leading-tight">{displayName}</p>
                <p className="text-[10px] text-gray-400">
                  {isAdmin ? "أدمن" : "مستخدم"}
                </p>
              </div>
              <FiChevronDown className="text-gray-400 text-xs hidden md:block" />
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.12 }}
                  className="absolute top-full left-0 mt-2 w-48 py-1 rounded-xl bg-[#151518] border border-white/[0.12] shadow-2xl shadow-black/50 z-50 overflow-hidden"
                >
                  <div className="px-4 py-2 border-b border-white/[0.08]">
                    <p className="text-sm text-white font-medium truncate">{displayName}</p>
                    <p className="text-xs text-gray-400">{user?.email || ""}</p>
                  </div>
                  {isAdmin && (
                    <Link
                      href="/dashboard/admin"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/[0.06] transition-all"
                    >
                      <FiUserCheck className="text-sm" />
                      <span>لوحة الأدمن</span>
                    </Link>
                  )}
                  <button
                    onClick={() => { setProfileOpen(false); handleLogout(); }}
                    className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-status-danger hover:bg-status-danger/10 transition-all"
                  >
                    <FiLogOut className="text-sm" />
                    <span>تسجيل الخروج</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
