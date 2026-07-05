"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@/app/providers";
import { FiUsers, FiGrid, FiShield, FiArrowLeft, FiUserCheck, FiActivity } from "react-icons/fi";
import { fetchDashboardStats, type DashboardStats } from "@/data/dashboard";
import WelcomeCard from "@/components/home/WelcomeCard";
import StatsGrid from "@/components/home/StatsGrid";
import QuickActions from "@/components/home/QuickActions";
import ReportsWidget from "@/components/home/ReportsWidget";
import ActivitiesTimeline from "@/components/home/ActivitiesTimeline";

const adminLinks = [
  { label: "المستخدمين", desc: "إدارة المستخدمين والصلاحيات", icon: FiUsers, href: "/dashboard/admin/users", color: "from-cyan-400 to-blue-500" },
  { label: "البلديات", desc: "إدارة بيانات البلديات", icon: FiGrid, href: "/dashboard/admin/municipalities", color: "from-emerald-400 to-teal-500" },
  { label: "بيانات صمود", desc: "إدارة مؤشرات الصمود", icon: FiShield, href: "/dashboard/admin/samood", color: "from-violet-400 to-purple-500" },
];

export default function DashboardHome() {
  const { isAdmin } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    fetchDashboardStats().then(setStats);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <WelcomeCard />

      {stats && (
        <StatsGrid
          usersCount={stats.usersCount}
          samoodOverall={stats.samoodOverall}
          samoodTarget={stats.samoodTarget}
          samoodMonth={stats.samoodMonth}
          reportsCount={stats.reportsCount}
          municipalitiesCount={stats.municipalitiesCount}
        />
      )}

      {isAdmin && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="bg-white rounded-2xl border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                <FiUserCheck className="text-white text-sm" />
              </div>
              <h2 className="text-base font-bold text-gray-900">لوحة التحكم - الأدمن</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {adminLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href}>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100 hover:border-cyan-200 hover:bg-cyan-50/50 transition-all">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0`}>
                        <Icon className="text-white text-sm" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-900">{item.label}</p>
                        <p className="text-[11px] text-gray-500 truncate">{item.desc}</p>
                      </div>
                      <FiArrowLeft className="mr-auto text-gray-300 text-sm shrink-0" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <QuickActions />
        {stats && (
          <ReportsWidget
            reportsCount={stats.reportsCount}
            municipalitiesCount={stats.municipalitiesCount}
          />
        )}
      </div>

      <ActivitiesTimeline />
    </motion.div>
  );
}
