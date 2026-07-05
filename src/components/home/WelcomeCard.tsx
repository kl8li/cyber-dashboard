"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiClock, FiMapPin } from "react-icons/fi";
import { useAuth } from "@/app/providers";

function dash(v: string) {
  return { "--dash": v } as React.CSSProperties;
}

export default function WelcomeCard() {
  const { user, profile, isAdmin } = useAuth();
  const displayName = profile?.username || user?.email?.split("@")[0] || "مستخدم";
  console.log("[WelcomeCard] profile:", profile, "isAdmin:", isAdmin);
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
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl border border-gray-200"
    >
      <div className="p-6 md:p-8 relative">
        <div className="relative">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1 text-xs text-emerald-700 mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-glow" />
            <span>النظام فعال | جميع المؤشرات ضمن المستوى الطبيعي</span>
          </motion.div>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            {greeting()}،{" "}
            <span className="text-cyan-600">{displayName}</span>
            {isAdmin ? (
              <span className="inline-flex items-center mr-2 align-middle text-xs font-bold text-cyan-600 bg-cyan-50 border border-cyan-200 px-2 py-0.5 rounded-full">Admin</span>
            ) : (
              <span className="inline-flex items-center mr-2 align-middle text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">User</span>
            )}
          </h1>

          <p className="text-gray-500 text-sm">
            مرحباً بك في منصة القيادة والتحكم - مركز إدارة الأزمات والطوارئ بمحافظة حفر الباطن
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1.5">
              <FiClock className="text-cyan-600" />
              <span className="font-mono text-cyan-600" dir="ltr">
                {time.toLocaleTimeString("ar-SA")}
              </span>
            </span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span>
              {time.toLocaleDateString("ar-SA", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span className="flex items-center gap-1.5">
              <FiMapPin className="text-emerald-500" />
              حفر الباطن، المملكة العربية السعودية
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
