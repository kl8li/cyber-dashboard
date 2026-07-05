"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  value: number;
  max?: number;
  target?: number;
  label?: string;
  color?: string;
  showLabel?: boolean;
}

export default function ProgressBar({
  value,
  max = 100,
  label,
  color = "from-cyan-400 to-blue-500",
  showLabel = true,
}: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100);

  const statusColor =
    pct >= 80 ? "text-saudi-green-light" : pct >= 60 ? "text-cyan-400" : pct >= 40 ? "text-gold" : "text-red-400";

  return (
    <div className="space-y-1.5">
      {showLabel && (
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400">{label}</span>
          <span className={`font-bold ${statusColor}`}>{value}/{max}</span>
        </div>
      )}
      <div className="h-2.5 rounded-full bg-white/15 overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={`h-full rounded-full bg-gradient-to-l ${color} relative`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </motion.div>
      </div>
    </div>
  );
}
