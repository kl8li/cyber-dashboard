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
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center">
            <FiSettings className="text-gray-400 text-lg" />
          </div>
          <div>
            <h1 className="dashboard-title">الإعدادات</h1>
            <p className="text-sm text-gray-500">إدارة إعدادات النظام والملف الشخصي</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6">
          <div className="flex items-center gap-3 mb-6">
            <FiUser className="text-gray-400 text-xl" />
            <h2 className="card-title">الملف الشخصي</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="form-label">الاسم</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="form-input" dir="rtl" />
            </div>
            <div>
              <label className="form-label">البريد الإلكتروني</label>
              <input type="email" value={email} readOnly className="form-input opacity-60" dir="ltr" />
            </div>
            <div>
              <label className="form-label">الصلاحية</label>
              <input type="text" value={profile?.role === "admin" ? "أدمن" : "مستخدم"} readOnly className="form-input opacity-60" dir="rtl" />
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass p-6">
          <div className="flex items-center gap-3 mb-6">
            <FiMoon className="text-gray-400 text-xl" />
            <h2 className="card-title">التفضيلات</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-white/[0.04]">
              <div className="flex items-center gap-3">
                {theme === "dark" ? <FiMoon className="text-gray-400" /> : <FiSun className="text-status-warning" />}
                <span className="text-sm text-gray-300">الوضع الليلي</span>
              </div>
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className={`toggle-switch ${theme === "dark" ? "active" : ""}`}
              >
                <div className="toggle-switch__thumb" />
              </button>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-white/[0.04]">
              <div className="flex items-center gap-3">
                <FiBell className="text-gray-400" />
                <span className="text-sm text-gray-300">الإشعارات</span>
              </div>
              <div className="toggle-switch active">
                <div className="toggle-switch__thumb" />
              </div>
            </div>
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <FiLock className="text-gray-400" />
                <span className="text-sm text-gray-300">المصادقة الثنائية</span>
              </div>
              <button className="text-xs text-status-info hover:text-white transition-colors">تفعيل</button>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6 lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <FiSave className="text-gray-400 text-xl" />
            <h2 className="card-title">حفظ التغييرات</h2>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            قم بحفظ التغييرات بعد تعديل الإعدادات
          </p>
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={handleSave}
            className="btn-primary"
          >
            حفظ الإعدادات
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
