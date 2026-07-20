"use client";

import { useState, useEffect } from "react";
import { FiBell } from "react-icons/fi";

interface HeaderProps {
  onMenuToggle: () => void;
}

export default function Header({ onMenuToggle }: HeaderProps) {
  const [time, setTime] = useState(new Date());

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
    <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-cyber-bg/80 backdrop-blur-xl">
      <div className="flex items-center justify-between px-4 md:px-6 py-3">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="md:hidden text-gray-500 hover:text-white p-2 rounded-lg hover:bg-white/[0.04] transition-all"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="md:hidden text-xs text-gray-500">
            <p>{formatDate(time)}</p>
            <p className="font-mono text-status-info">{formatTime(time)}</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3 text-xs text-gray-500 bg-white/[0.03] border border-white/[0.06] rounded-lg px-3 py-1.5">
          <span>{formatDate(time)}</span>
          <span className="w-px h-3 bg-white/[0.08]" />
          <span className="font-mono text-status-info">{formatTime(time)}</span>
        </div>

        <button className="btn-icon relative">
          <FiBell className="text-sm" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-status-danger" />
        </button>
      </div>
    </header>
  );
}
