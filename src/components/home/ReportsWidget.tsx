"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiFileText, FiGrid, FiChevronLeft } from "react-icons/fi";

interface ReportsWidgetProps {
  reportsCount: number;
  municipalitiesCount: number;
}

export default function ReportsWidget({ reportsCount, municipalitiesCount }: ReportsWidgetProps) {
  const reportPct = municipalitiesCount > 0 ? Math.min((reportsCount / municipalitiesCount) * 20, 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.35 }}
      className="glass p-6"
    >
      <h2 className="section-title">ملخص التقارير</h2>

      <Link href="/dashboard/municipalities">
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-all cursor-pointer mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-gray-400">
              <FiGrid className="text-sm" />
            </div>
            <div>
              <p className="text-xs text-gray-500">البلديات</p>
              <p className="text-white font-bold">{municipalitiesCount} بلدية</p>
            </div>
          </div>
          <FiChevronLeft className="text-gray-600" />
        </div>
      </Link>

      <div className="p-4 rounded-xl bg-white/[0.03] mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-[#8E0E00]">
            <FiFileText className="text-sm" />
          </div>
          <div>
            <p className="text-xs text-gray-500">إجمالي التقارير</p>
            <p className="text-white font-bold text-lg">{reportsCount} تقرير</p>
          </div>
        </div>
        <div className="mt-3 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${reportPct}%` }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="h-full rounded-full bg-[#8E0E00]"
          />
        </div>
      </div>

      <p className="text-xs text-gray-600">
        آخر تحديث:{" "}
        {new Date().toLocaleDateString("ar-SA", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>
    </motion.div>
  );
}
