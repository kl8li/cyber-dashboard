"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiClock, FiMapPin } from "react-icons/fi";
import { useAuth } from "@/app/providers";

export default function WelcomeCard() {
  const { user, profile, isAdmin } = useAuth();
  const displayName = profile?.username || user?.email?.split("@")[0] || "مستخدم";
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const greeting = () => {
    const h = time.getHours();
    if (h < 12) return "صباح الخير";
    if (h < 17) return "مساء الخير";
    return "مساء الخير";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-premium overflow-hidden"
    >
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-2 text-xs text-status-success mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-status-success animate-pulse-glow" />
          <span>النظام فعال | جميع المؤشرات ضمن المستوى الطبيعي</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
          {greeting()}،{" "}
          <span className="text-white/80">{displayName}</span>
          {isAdmin ? (
            <span className="inline-flex items-center mr-2 align-middle text-xs font-bold text-status-success bg-status-success/10 border border-status-success/20 px-2 py-0.5 rounded-md">Admin</span>
          ) : (
            <span className="inline-flex items-center mr-2 align-middle text-xs font-bold text-gray-400 bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 rounded-md">User</span>
          )}
        </h1>

        <p className="text-sm text-gray-500">
          مرحباً بك في منصة القيادة والتحكم - مركز إدارة الأزمات والطوارئ بمحافظة حفر الباطن
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <FiClock className="text-gray-400" />
            <span className="font-mono text-gray-300" dir="ltr">
              {time.toLocaleTimeString("ar-SA")}
            </span>
          </span>
          <span className="w-px h-3 bg-white/[0.06]" />
          <span>
            {time.toLocaleDateString("ar-SA", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span className="w-px h-3 bg-white/[0.06]" />
          <span className="flex items-center gap-1.5">
            <FiMapPin className="text-gray-400" />
            حفر الباطن، المملكة العربية السعودية
          </span>
        </div>
      </div>
    </motion.div>
  );
}
