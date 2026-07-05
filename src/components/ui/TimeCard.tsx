"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export type TimePeriod = "morning" | "evening" | "night";

function getTimePeriod(): TimePeriod {
  const h = new Date().getHours();
  if (h >= 6 && h < 12) return "morning";
  if (h >= 12 && h < 18) return "evening";
  return "night";
}

export function getPeriodText(period: TimePeriod) {
  switch (period) {
    case "morning": return "الفترة الصباحية";
    case "evening": return "الفترة المسائية";
    case "night": return "الفترة الليلية";
  }
}

interface TimeCardProps {
  period?: TimePeriod;
  fixed?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export default function TimeCard({ period: propPeriod, fixed = false, children, className = "" }: TimeCardProps) {
  const [period, setPeriod] = useState<TimePeriod>(propPeriod || getTimePeriod());

  useEffect(() => {
    if (fixed && propPeriod) {
      setPeriod(propPeriod);
      return;
    }
    setPeriod(getTimePeriod());
    const interval = setInterval(() => setPeriod(getTimePeriod()), 60000);
    return () => clearInterval(interval);
  }, [fixed, propPeriod]);

  const shadow =
    period === "morning"
      ? "shadow-[0_0_20px_rgba(251,191,36,0.12)]"
      : period === "evening"
      ? "shadow-[0_0_20px_rgba(249,115,22,0.12)]"
      : "shadow-[0_0_20px_rgba(148,163,184,0.08)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`relative overflow-hidden ${className}`}
    >
      <div className={`relative w-full h-full rounded-2xl overflow-hidden transition-all duration-700 ${shadow}`}>
        {/* Background gradients - soft/muted */}
        {period === "morning" && (
          <div className="absolute inset-0 bg-gradient-to-br from-amber-100/60 via-yellow-50/80 to-orange-100/60 transition-all duration-700" />
        )}
        {period === "evening" && (
          <div className="absolute inset-0 bg-gradient-to-br from-orange-200/50 via-pink-200/40 to-purple-200/50 transition-all duration-700" />
        )}
        {period === "night" && (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-slate-700/80 via-slate-800/80 to-slate-900/80 transition-all duration-700" />
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-0.5 h-0.5 bg-white/40 rounded-full"
                style={{
                  top: `${5 + Math.random() * 40}%`,
                  left: `${5 + Math.random() * 90}%`,
                  opacity: 0.2 + Math.random() * 0.3,
                }}
              />
            ))}
          </>
        )}

        {/* Sun / Sunset / Moon - moved to bottom-left, smaller */}
        {period === "morning" && (
          <div className="absolute bottom-3 left-3 w-8 h-8 rounded-full bg-gradient-to-br from-amber-200/60 to-yellow-200/60 shadow-[0_0_12px_rgba(251,191,36,0.15)]" />
        )}
        {period === "evening" && (
          <>
            <div className="absolute bottom-3 left-3 w-8 h-8 rounded-full bg-gradient-to-br from-orange-300/50 to-pink-300/40 shadow-[0_0_12px_rgba(249,115,22,0.12)]" />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-orange-200/15 to-transparent blur-[2px]" />
          </>
        )}
        {period === "night" && (
          <div className="absolute bottom-3 left-3 w-7 h-7 rounded-full bg-gradient-to-br from-slate-200/70 to-slate-300/60 shadow-[0_0_8px_rgba(203,213,225,0.08)]">
            <div className="absolute top-1 left-1 w-5 h-5 rounded-full bg-gradient-to-br from-slate-700/80 to-slate-800/80" />
          </div>
        )}

        {/* Content */}
        <div className="relative z-10 h-full">{children}</div>

        {/* Glass border */}
        <div className="absolute inset-0 rounded-2xl border border-white/10 pointer-events-none" />
      </div>
    </motion.div>
  );
}
