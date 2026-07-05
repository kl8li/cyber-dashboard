"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { useAuth } from "@/app/providers";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import {
  FiHome,
  FiCalendar,
  FiShield,
  FiGrid,
  FiMapPin,
  FiImage,
  FiSettings,
  FiLogOut,
  FiBell,
  FiSearch,
  FiUserCheck,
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

export default function Navbar() {
  const pathname = usePathname();
  const { user, profile, logout, isAdmin } = useAuth();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchFormRef = useRef<HTMLFormElement>(null);

  const menuItems = isAdmin
    ? [...baseMenuItems, { icon: FiUserCheck, label: "لوحة الأدمن", path: "/dashboard/admin" }]
    : baseMenuItems;

  const handleLogout = async () => {
    await logout();
    toast.success("تم تسجيل الخروج");
    router.push("/");
  };

  const displayName = profile?.username || user?.email?.split("@")[0] || "مستخدم";

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchFormRef.current && !searchFormRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleSearchToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!searchOpen) {
      setSearchOpen(true);
      setTimeout(() => searchInputRef.current?.focus(), 100);
    } else if (searchInputRef.current?.value === "") {
      setSearchOpen(false);
    }
  };

  const closeSearch = () => {
    setSearchOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar__container">
        <Link href="/dashboard" className="navbar__brand" id="navbar-brand">
          <div className="flex items-center gap-2">
            <Logo size="sm" />
            <div className="leading-tight hidden sm:block">
              <p className="text-sm font-bold text-gray-900">منصة القيادة</p>
              <p className="text-[10px] text-gray-500">والتحكم الأمني</p>
            </div>
          </div>
        </Link>

        <nav className={`navbar__menu ${mobileMenuOpen ? "is-active" : ""}`} id="navbar-menu">
          <ul className="navbar__list">
            {menuItems.map((item) => {
              const isActive = pathname === item.path;
              const Icon = item.icon;
              return (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className={`navbar__link ${isActive ? "navbar__link--active" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Icon className="navbar__link-icon" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

          {isAdmin && (
            <div className="fixed top-2 left-1/2 -translate-x-1/2 z-[999] bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              ADMIN ACTIVE
            </div>
          )}

          <div className="navbar__actions">
          <form
            ref={searchFormRef}
            className={`search-form ${searchOpen ? "is-open" : ""}`}
            role="search"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              ref={searchInputRef}
              className="search-form__input"
              type="search"
              placeholder="بحث..."
              aria-label="بحث"
            />
            <button
              className="search-form__submit"
              aria-label="بحث"
              onClick={handleSearchToggle}
              type="button"
            >
              <FiSearch />
            </button>
          </form>

          {isAdmin && (
            <Link
              href="/dashboard/admin"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-600 text-xs font-bold hover:bg-red-500/20 transition-all"
            >
              <FiUserCheck className="text-sm" />
              Admin Panel
            </Link>
          )}

          <button className="navbar__icon-btn">
            <FiBell />
            <span className="navbar__badge" />
          </button>

          <div className="navbar__profile">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="navbar__profile-btn"
            >
              <div className="navbar__avatar">
                {displayName?.[0] || "U"}
              </div>
              <span className="navbar__profile-name hidden md:block">{displayName}</span>
              {isAdmin && <span className="hidden md:inline-flex text-[10px] font-bold text-cyan-600 bg-cyan-100 px-1.5 py-0.5 rounded-full leading-none">ADMIN</span>}
            </button>
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="navbar__dropdown"
                >
                  {isAdmin && (
                    <Link
                      href="/dashboard/admin"
                      onClick={() => setProfileOpen(false)}
                      className="navbar__dropdown-item"
                    >
                      <FiShield />
                      <span>لوحة الأدمن</span>
                    </Link>
                  )}
                  <button
                    onClick={() => { setProfileOpen(false); handleLogout(); }}
                    className="navbar__dropdown-item navbar__dropdown-item--danger"
                  >
                    <FiLogOut />
                    <span>تسجيل الخروج</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            className="navbar__toggle"
            id="navbar-toggle"
            aria-label="فتح القائمة"
            aria-expanded={mobileMenuOpen}
            aria-controls="navbar-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            &#x2630;
          </button>
        </div>
      </div>
    </header>
  );
}
