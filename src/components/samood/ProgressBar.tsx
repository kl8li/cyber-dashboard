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
  color = "bg-status-info",
  showLabel = true,
}: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100);

  const statusColor =
    pct >= 80 ? "text-status-success" : pct >= 60 ? "text-status-info" : pct >= 40 ? "text-status-warning" : "text-status-danger";

  return (
    <div className="space-y-1.5">
      {showLabel && (
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">{label}</span>
          <span className={`font-bold ${statusColor}`}>{value}/{max}</span>
        </div>
      )}
      <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
}
