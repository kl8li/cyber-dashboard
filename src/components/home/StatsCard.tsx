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
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="card-dots glass-hover transition-all"
    >
      <div className="dots">
        <span className="dot-blue" />
        <span className="dot-purple" />
        <span className="dot-pink" />
      </div>
      <div className="p-5 pt-0">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}>
            <Icon className="text-white text-lg" />
          </div>
          {ringValue !== undefined && (
            <div className="relative w-11 h-11">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="2.5" />
                <motion.circle
                  cx="18" cy="18" r="15" fill="none"
                  stroke={ringColor || "#22d3ee"}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 15}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 15 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 15 * (1 - Math.min(ringValue, 100) / 100) }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[9px] font-bold text-gray-900">{ringValue}%</span>
              </div>
            </div>
          )}
        </div>
        <p className="text-2xl font-bold text-gray-900">
          <AnimatedCounter end={value} suffix={suffix} />
        </p>
        <p className="text-xs text-gray-500 mt-1">{label}</p>
      </div>
    </motion.div>
  );
}
