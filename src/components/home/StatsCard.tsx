"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/samood/AnimatedCounter";

interface StatsCardProps {
  label: string;
  value: number;
  suffix?: string;
  icon: React.ElementType;
  color: string;
  ringColor?: string;
  ringValue?: number;
  index?: number;
}

export default function StatsCard({
  label,
  value,
  suffix = "",
  icon: Icon,
  color,
  ringColor,
  ringValue,
  index = 0,
}: StatsCardProps) {
  const ringPct = ringValue !== undefined ? Math.min(ringValue, 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -2 }}
      className="glass hover:bg-white/[0.06] transition-all p-5"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="text-white text-base" />
        </div>
        {ringValue !== undefined && (
          <div className="relative w-10 h-10">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2.5" />
              <motion.circle
                cx="18" cy="18" r="15" fill="none"
                stroke={ringColor || "#22C55E"}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 15}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 15 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 15 * (1 - ringPct / 100) }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[9px] font-bold text-white">{ringPct}%</span>
            </div>
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-white">
        <AnimatedCounter end={value} suffix={suffix} />
      </p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </motion.div>
  );
}
