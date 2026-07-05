"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiSettings,
  FiUser,
  FiBell,
  FiLock,
  FiSave,
  FiMoon,
  FiSun,
} from "react-icons/fi";
import { useTheme } from "next-themes";
import { useAuth } from "@/app/providers";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { profile, user, refreshProfile } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (profile) setName(profile.username || "");
    if (user?.email) setEmail(user.email);
  }, [profile, user]);

  const handleSave = async () => {
    const supabase = (await import("@/lib/supabase/client")).createClient();
    const { error } = await supabase
      .from("profiles")
      .update({ username: name })
      .eq("id", user?.id);

    if (error) {
      toast.error("فشل حفظ التغييرات");
    } else {
      await refreshProfile();
      toast.success("تم حفظ الإعدادات بنجاح");
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
            <FiSettings className="text-white text-lg" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">الإعدادات</h1>
            <p className="text-sm text-gray-400">إدارة إعدادات النظام والملف الشخصي</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <FiUser className="text-cyan-400 text-xl" />
            <h2 className="text-lg font-bold text-white">الملف الشخصي</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">الاسم</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/15 border border-white/20 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-cyan-400/30"
                dir="rtl"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">البريد الإلكتروني</label>
              <input
                type="email"
                value={email}
                readOnly
                className="w-full bg-white/15 border border-white/20 rounded-xl py-2.5 px-4 text-gray-400 text-sm"
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">الصلاحية</label>
              <input
                type="text"
                value={profile?.role === "admin" ? "أدمن" : "مستخدم"}
                readOnly
                className="w-full bg-white/15 border border-white/20 rounded-xl py-2.5 px-4 text-gray-400 text-sm"
                dir="rtl"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <FiMoon className="text-cyan-400 text-xl" />
            <h2 className="text-lg font-bold text-white">التفضيلات</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-white/5">
              <div className="flex items-center gap-3">
                {theme === "dark" ? <FiMoon className="text-cyan-400" /> : <FiSun className="text-amber-400" />}
                <span className="text-sm text-gray-300">الوضع الليلي</span>
              </div>
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className={`relative w-12 h-6 rounded-full transition-colors ${theme === "dark" ? "bg-cyan-400/30" : "bg-white/20"}`}
              >
                <motion.div
                  animate={{ x: theme === "dark" ? 24 : 2 }}
                  className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                />
              </button>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-white/5">
              <div className="flex items-center gap-3">
                <FiBell className="text-cyan-400" />
                <span className="text-sm text-gray-300">الإشعارات</span>
              </div>
              <div className="w-12 h-6 rounded-full bg-cyan-400/30 relative cursor-pointer">
                <motion.div
                  animate={{ x: 24 }}
                  className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                />
              </div>
            </div>
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <FiLock className="text-cyan-400" />
                <span className="text-sm text-gray-300">المصادقة الثنائية</span>
              </div>
              <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">تفعيل</button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <FiSave className="text-cyan-400 text-xl" />
            <h2 className="text-lg font-bold text-white">حفظ التغييرات</h2>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            قم بحفظ التغييرات بعد تعديل الإعدادات
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            className="w-full bg-gradient-to-l from-cyan-400 to-royal-500 text-white font-bold py-3 rounded-xl"
          >
            حفظ الإعدادات
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
