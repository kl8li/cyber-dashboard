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
  { label: "المستخدمين", desc: "إدارة المستخدمين والصلاحيات", icon: FiUsers, href: "/dashboard/admin/users" },
  { label: "البلديات", desc: "إدارة بيانات البلديات", icon: FiGrid, href: "/dashboard/admin/municipalities" },
  { label: "بيانات صمود", desc: "إدارة مؤشرات الصمود", icon: FiShield, href: "/dashboard/admin/samood" },
  { label: "المناوبات", desc: "إدارة جدول المناوبات", icon: FiCalendar, href: "/dashboard/manawibat" },
];

export default function AdminPage() {
  return (
    <AdminGuard>
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-status-success/10 flex items-center justify-center">
              <FiUserCheck className="text-status-success text-lg" />
            </div>
            <div>
              <h1 className="dashboard-title">لوحة التحكم - الأدمن</h1>
              <p className="text-sm text-gray-500">إدارة النظام والبيانات</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {adminLinks.map((item, i) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="glass p-5 glass-hover cursor-pointer group h-full"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.06] flex items-center justify-center mb-4 text-gray-400">
                    <Icon className="text-xl" />
                  </div>
                  <h3 className="text-white font-bold mb-1">{item.label}</h3>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                  <div className="flex items-center gap-1 mt-3 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>الدخول</span>
                    <FiArrowLeft className="text-sm" />
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass p-6">
            <h3 className="card-title mb-4 flex items-center gap-2">
              <FiActivity className="text-gray-400" /> معلومات النظام
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-white/[0.04]">
                <span className="text-gray-500">الإصدار</span>
                <span className="text-white">2.0.0 - Supabase</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/[0.04]">
                <span className="text-gray-500">نظام المصادقة</span>
                <span className="text-status-success">Supabase Auth</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/[0.04]">
                <span className="text-gray-500">قاعدة البيانات</span>
                <span className="text-status-info">PostgreSQL (Supabase)</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-500">حالة النظام</span>
                <span className="flex items-center gap-1.5 text-status-success">
                  <span className="w-2 h-2 rounded-full bg-status-success animate-pulse-glow" />
                  نشط
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass p-6">
            <h3 className="card-title mb-4 flex items-center gap-2">
              <FiShield className="text-status-success" /> الصلاحيات
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="w-8 h-8 rounded-lg bg-status-success/10 flex items-center justify-center text-status-success text-xs font-bold shrink-0">
                  A
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Admin</p>
                  <p className="text-xs text-gray-500">تحكم كامل في النظام</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-gray-400 text-xs font-bold shrink-0">
                  U
                </div>
                <div>
                  <p className="text-white text-sm font-medium">User</p>
                  <p className="text-xs text-gray-500">عرض البيانات فقط</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AdminGuard>
  );
}
