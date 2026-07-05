"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiBell, FiSearch } from "react-icons/fi";

interface HeaderProps {
  onMenuToggle: () => void;
}

export default function Header({ onMenuToggle }: HeaderProps) {
  const [time, setTime] = useState(new Date());
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (d: Date) =>
    d.toLocaleDateString("ar-SA", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const formatTime = (d: Date) =>
    d.toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between px-4 md:px-6 py-3">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="md:hidden text-gray-500 hover:text-gray-900 p-2 rounded-xl hover:bg-gray-100"
          >
            <FiMenu className="text-xl" />
          </button>

          {/* Search */}
          <motion.div
            animate={{ width: searchOpen ? 240 : 40 }}
            className="relative"
          >
            <input
              type="text"
              placeholder="بحث..."
              onFocus={() => setSearchOpen(true)}
              onBlur={(e) => !e.target.value && setSearchOpen(false)}
              className={`bg-gray-100 border border-gray-200 rounded-xl py-2 pr-10 pl-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-cyan-400/50 transition-all w-full ${searchOpen ? "opacity-100" : "opacity-0"}`}
              dir="rtl"
            />
            <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          </motion.div>
        </div>

        <div className="flex items-center gap-4">
          {/* Date/Time */}
          <div className="hidden md:block text-left">
            <p className="text-xs text-gray-500">{formatDate(time)}</p>
            <p className="text-sm font-mono text-cyan-600 font-bold" dir="ltr">
              {formatTime(time)}
            </p>
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-xl hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-all">
            <FiBell className="text-lg" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-pulse-glow" />
          </button>
        </div>
      </div>

      {/* Mobile date/time */}
      <div className="md:hidden px-4 pb-2 flex justify-between text-xs text-gray-500">
        <span>{formatDate(time)}</span>
        <span className="text-cyan-600 font-mono" dir="ltr">{formatTime(time)}</span>
      </div>
    </header>
  );
}
