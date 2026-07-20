"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiCalendar, FiGrid, FiMapPin, FiShield } from "react-icons/fi";

const actions = [
  { label: "جدول المناوبات", href: "/dashboard/manawibat", icon: FiCalendar, desc: "عرض وإدارة المناوبات" },
  { label: "متابعة البلديات", href: "/dashboard/municipalities", icon: FiGrid, desc: "إدارة بلديات المحافظة" },
  { label: "البلاغات والخريطة", href: "/dashboard/balaghat", icon: FiMapPin, desc: "استعراض البلاغات" },
  { label: "مؤشر صمود", href: "/dashboard/samood", icon: FiShield, desc: "مؤشرات قياس النضج" },
];

export default function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="glass p-6"
    >
      <h2 className="section-title">الإجراءات السريعة</h2>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, i) => {
          const Icon = action.icon;
          return (
            <Link key={action.href} href={action.href}>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="glass-hover rounded-xl p-4 cursor-pointer h-full border border-transparent"
              >
                <div className="w-9 h-9 rounded-lg bg-white/[0.06] flex items-center justify-center mb-3 text-gray-400">
                  <Icon className="text-sm" />
                </div>
                <p className="text-sm font-bold text-white">{action.label}</p>
                <p className="text-[10px] text-gray-500 mt-0.5">{action.desc}</p>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
}
