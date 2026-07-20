"use client";

import { motion } from "framer-motion";
import { FiFileText, FiShield, FiCalendar, FiUser, FiGitCommit } from "react-icons/fi";

const activities = [
  {
    action: "تحديث مؤشرات صمود",
    time: "منذ 5 دقائق",
    user: "مدير النظام",
    icon: FiShield,
    color: "bg-status-success/10 text-status-success",
  },
  {
    action: "تسجيل بلاغ جديد - تجمع مياه",
    time: "منذ 15 دقيقة",
    user: "أحمد",
    icon: FiFileText,
    color: "bg-status-info/10 text-status-info",
  },
  {
    action: "تعديل جدول المناوبات",
    time: "منذ 30 دقيقة",
    user: "خالد",
    icon: FiCalendar,
    color: "bg-status-warning/10 text-status-warning",
  },
  {
    action: "رفع تقرير الفرضية",
    time: "منذ ساعة",
    user: "محمد",
    icon: FiGitCommit,
    color: "bg-[#8E0E00]/10 text-[#8E0E00]",
  },
];

export default function ActivitiesTimeline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass p-6"
    >
      <h2 className="section-title">آخر النشاطات</h2>
      <div className="space-y-1">
        {activities.map((activity, i) => {
          const Icon = activity.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}
              className="flex items-center gap-3 py-3 border-b border-white/[0.04] last:border-0"
            >
              <div className={`w-8 h-8 rounded-lg ${activity.color} flex items-center justify-center shrink-0`}>
                <Icon className="text-xs" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-200 truncate">{activity.action}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <FiUser className="text-[10px] text-gray-600" />
                  <span className="text-[11px] text-gray-500">{activity.user}</span>
                </div>
              </div>
              <span className="text-[11px] text-gray-600 shrink-0">{activity.time}</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
