"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiFileText, FiGrid, FiChevronLeft } from "react-icons/fi";

interface ReportsWidgetProps {
  reportsCount: number;
  municipalitiesCount: number;
}

export default function ReportsWidget({ reportsCount, municipalitiesCount }: ReportsWidgetProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.45 }}
      className="card-dots"
    >
      <div className="dots">
        <span className="dot-blue" />
        <span className="dot-purple" />
        <span className="dot-pink" />
      </div>
      <div className="p-6 pt-0">
      <h2 className="text-lg font-bold text-white mb-4">ملخص التقارير</h2>

      <Link href="/dashboard/municipalities">
        <div className="flex items-center justify-between p-4 rounded-xl bg-white/15 hover:bg-white/25 transition-all cursor-pointer mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
              <FiGrid className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-400">البلديات</p>
              <p className="text-white font-bold">{municipalitiesCount} بلدية</p>
            </div>
          </div>
          <FiChevronLeft className="text-gray-500" />
        </div>
      </Link>

      <div className="p-4 rounded-xl bg-white/15 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
            <FiFileText className="text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-400">إجمالي التقارير</p>
            <p className="text-white font-bold text-lg">{reportsCount} تقرير</p>
          </div>
        </div>
        <div className="mt-3 h-1.5 rounded-full bg-white/15 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${municipalitiesCount > 0 ? Math.min((reportsCount / municipalitiesCount) * 20, 100) : 0}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-l from-purple-400 to-pink-500"
          />
        </div>
      </div>

      <p className="text-xs text-gray-500">
        آخر تحديث:{" "}
        {new Date().toLocaleDateString("ar-SA", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>
      </div>
    </motion.div>
  );
}
