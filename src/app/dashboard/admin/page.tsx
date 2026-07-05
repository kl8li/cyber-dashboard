"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FiUsers,
  FiGrid,
  FiShield,
  FiCalendar,
  FiArrowLeft,
  FiUserCheck,
  FiActivity,
} from "react-icons/fi";
import { AdminGuard } from "@/components/admin/AdminGuard";

const adminLinks = [
  {
    label: "المستخدمين",
    desc: "إدارة المستخدمين والصلاحيات",
    icon: FiUsers,
    href: "/dashboard/admin/users",
    color: "from-cyan-400 to-blue-500",
  },
  {
    label: "البلديات",
    desc: "إدارة بيانات البلديات",
    icon: FiGrid,
    href: "/dashboard/admin/municipalities",
    color: "from-emerald-400 to-teal-500",
  },
  {
    label: "بيانات صمود",
    desc: "إدارة مؤشرات الصمود",
    icon: FiShield,
    href: "/dashboard/admin/samood",
    color: "from-violet-400 to-purple-500",
  },
  {
    label: "المناوبات",
    desc: "إدارة جدول المناوبات",
    icon: FiCalendar,
    href: "/dashboard/manawibat",
    color: "from-amber-400 to-orange-500",
  },
];

export default function AdminPage() {
  return (
    <AdminGuard>
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
              <FiUserCheck className="text-white text-lg" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">لوحة التحكم - الأدمن</h1>
              <p className="text-sm text-gray-400">إدارة النظام والبيانات</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {adminLinks.map((item, i) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass rounded-2xl p-5 hover:border-cyan-400/20 transition-all cursor-pointer group h-full"
                >
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
                    <Icon className="text-white text-xl" />
                  </div>
                  <h3 className="text-white font-bold mb-1">{item.label}</h3>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                  <div className="flex items-center gap-1 mt-3 text-xs text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>الدخول</span>
                    <FiArrowLeft className="text-sm" />
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <FiActivity className="text-cyan-400" /> معلومات النظام
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-gray-400">الإصدار</span>
                <span className="text-white">2.0.0 - Supabase</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-gray-400">نظام المصادقة</span>
                <span className="text-emerald-400">Supabase Auth</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-gray-400">قاعدة البيانات</span>
                <span className="text-cyan-400">PostgreSQL (Supabase)</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-400">حالة النظام</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  نشط
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <FiShield className="text-emerald-400" /> الصلاحيات
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-cyan-400/5 border border-cyan-400/10">
                <div className="w-8 h-8 rounded-lg bg-red-400/10 flex items-center justify-center text-red-400 text-xs font-bold shrink-0">
                  A
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Admin</p>
                  <p className="text-xs text-gray-400">تحكم كامل في النظام</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-400/5 border border-emerald-400/10">
                <div className="w-8 h-8 rounded-lg bg-emerald-400/10 flex items-center justify-center text-emerald-400 text-xs font-bold shrink-0">
                  U
                </div>
                <div>
                  <p className="text-white text-sm font-medium">User</p>
                  <p className="text-xs text-gray-400">عرض البيانات فقط</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AdminGuard>
  );
}
