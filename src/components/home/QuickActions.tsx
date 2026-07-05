"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiCalendar, FiGrid, FiMapPin, FiShield } from "react-icons/fi";

const actions = [
  { label: "جدول المناوبات", href: "/dashboard/manawibat", icon: FiCalendar, color: "from-cyan-400 to-blue-500", desc: "عرض وإدارة المناوبات" },
  { label: "متابعة البلديات", href: "/dashboard/municipalities", icon: FiGrid, color: "from-emerald-400 to-teal-500", desc: "إدارة بلديات المحافظة" },
  { label: "البلاغات والخريطة", href: "/dashboard/balaghat", icon: FiMapPin, color: "from-amber-400 to-orange-500", desc: "استعراض البلاغات" },
  { label: "مؤشر صمود", href: "/dashboard/samood", icon: FiShield, color: "from-violet-400 to-purple-500", desc: "مؤشرات قياس النضج" },
];

export default function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4 }}
      className="card-dots"
    >
      <div className="dots">
        <span className="dot-blue" />
        <span className="dot-purple" />
        <span className="dot-pink" />
      </div>
      <div className="p-6 pt-0">
      <h2 className="text-lg font-bold text-white mb-4">الإجراءات السريعة</h2>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, i) => {
          const Icon = action.icon;
          return (
            <Link key={action.href} href={action.href}>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="glass rounded-xl p-4 cursor-pointer hover:border-cyan-400/20 transition-all h-full"
              >
                <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center mb-2`}>
                  <Icon className="text-white text-sm" />
                </div>
                <p className="text-sm font-bold text-white">{action.label}</p>
                <p className="text-[10px] text-gray-500 mt-0.5">{action.desc}</p>
              </motion.div>
            </Link>
          );
        })}
      </div>
      </div>
    </motion.div>
  );
}
