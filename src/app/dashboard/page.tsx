"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@/app/providers";
import { FiUsers, FiGrid, FiShield, FiArrowLeft, FiUserCheck } from "react-icons/fi";
import { fetchDashboardStats, type DashboardStats } from "@/data/dashboard";
import WelcomeCard from "@/components/home/WelcomeCard";
import StatsGrid from "@/components/home/StatsGrid";
import QuickActions from "@/components/home/QuickActions";
import ReportsWidget from "@/components/home/ReportsWidget";
import ActivitiesTimeline from "@/components/home/ActivitiesTimeline";

const adminLinks = [
  { label: "المستخدمين", desc: "إدارة المستخدمين والصلاحيات", icon: FiUsers, href: "/dashboard/admin/users" },
  { label: "البلديات", desc: "إدارة بيانات البلديات", icon: FiGrid, href: "/dashboard/admin/municipalities" },
  { label: "بيانات صمود", desc: "إدارة مؤشرات الصمود", icon: FiShield, href: "/dashboard/admin/samood" },
];

export default function DashboardHome() {
  const { isAdmin } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    fetchDashboardStats().then(setStats);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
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
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-premium p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-status-success/10 flex items-center justify-center">
              <FiUserCheck className="text-status-success text-sm" />
            </div>
            <h2 className="card-title">لوحة التحكم - الأدمن</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {adminLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all group">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center shrink-0 text-gray-400">
                      <Icon className="text-sm" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white">{item.label}</p>
                      <p className="text-[11px] text-gray-500 truncate">{item.desc}</p>
                    </div>
                    <FiArrowLeft className="mr-auto text-gray-600 text-sm shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
              );
            })}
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
