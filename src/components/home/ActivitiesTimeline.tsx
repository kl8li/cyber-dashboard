"use client";

import { motion } from "framer-motion";
import { FiFileText, FiShield, FiCalendar, FiUser, FiGitCommit } from "react-icons/fi";

const activities = [
  {
    action: "تحديث مؤشرات صمود",
    time: "منذ 5 دقائق",
    user: "مدير النظام",
    icon: FiShield,
    color: "bg-emerald-400/20 text-emerald-400",
  },
  {
    action: "تسجيل بلاغ جديد - تجمع مياه",
    time: "منذ 15 دقيقة",
    user: "أحمد",
    icon: FiFileText,
    color: "bg-cyan-400/20 text-cyan-400",
  },
  {
    action: "تعديل جدول المناوبات",
    time: "منذ 30 دقيقة",
    user: "خالد",
    icon: FiCalendar,
    color: "bg-amber-400/20 text-amber-400",
  },
  {
    action: "رفع تقرير الفرضية",
    time: "منذ ساعة",
    user: "محمد",
    icon: FiGitCommit,
    color: "bg-purple-400/20 text-purple-400",
  },
];

export default function ActivitiesTimeline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="card-dots"
    >
      <div className="dots">
        <span className="dot-blue" />
        <span className="dot-purple" />
        <span className="dot-pink" />
      </div>
      <div className="p-6 pt-0">
      <h2 className="text-lg font-bold text-white mb-4">آخر النشاطات</h2>
      <div className="space-y-1">
        {activities.map((activity, i) => {
          const Icon = activity.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0"
            >
              <div className={`w-9 h-9 rounded-lg ${activity.color} flex items-center justify-center shrink-0`}>
                <Icon className="text-sm" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-200 truncate">{activity.action}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <FiUser className="text-[10px] text-gray-500" />
                  <span className="text-[11px] text-gray-500">{activity.user}</span>
                </div>
              </div>
              <span className="text-[11px] text-gray-600 shrink-0">{activity.time}</span>
            </motion.div>
          );
        })}
      </div>
      </div>
    </motion.div>
  );
}
