"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/app/providers";
import toast from "react-hot-toast";
import { FiLock, FiEye, FiEyeOff, FiMail } from "react-icons/fi";

type AuthMode = "login" | "signup";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState<AuthMode>("login");
  const { login, loginWithGoogle, register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("يرجى إدخال البريد الإلكتروني وكلمة المرور");
      return;
    }
    setSubmitting(true);
    if (mode === "login") {
      const error = await login(email, password);
      setSubmitting(false);
      if (error) {
        toast.error(error === "Invalid login credentials" ? "بيانات الدخول غير صحيحة" : error);
      } else {
        toast.success("تم تسجيل الدخول بنجاح");
      }
    } else {
      const error = await register(email, password);
      setSubmitting(false);
      if (error) {
        toast.error(error);
      } else {
        toast.success("تم إنشاء الحساب بنجاح، يمكنك تسجيل الدخول الآن");
        setMode("login");
        setPassword("");
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="rounded-3xl p-8 md:p-12 w-full max-w-md relative z-10"
      style={{
        background: "rgba(255,255,255,0.55)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.3)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
      }}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.6, type: "spring" }}
        className="flex justify-center mb-6"
      >
        <svg
          width="56"
          height="56"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#007B80"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: "drop-shadow(0 0 6px rgba(0, 123, 128, 0.4))" }}
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center mb-8"
      >
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          منصة القيادة والتحكم
        </h1>
        <p className="text-gray-500 text-sm">مركز إدارة الأزمات والطوارئ</p>
        <p className="text-gray-400 text-xs mt-1">محافظة حفر الباطن</p>
      </motion.div>

      {/* Mode toggle */}
      <div className="flex bg-white/40 rounded-xl p-1 mb-6 border border-white/20">
        <button
          type="button"
          onClick={() => { setMode("login"); setPassword(""); }}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
            mode === "login"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          تسجيل الدخول
        </button>
        <button
          type="button"
          onClick={() => { setMode("signup"); setPassword(""); }}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
            mode === "signup"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          إنشاء حساب
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
        >
          <label className="block text-sm text-gray-600 mb-2">البريد الإلكتروني</label>
          <div className="relative">
            <FiMail className="absolute right-4 top-1/2 -translate-y-1/2 text-cyan-600/60 text-lg" />
            <input
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/60 border border-white/30 rounded-xl py-3 pr-12 pl-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
              placeholder="name@example.com"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2 }}
        >
          <label className="block text-sm text-gray-600 mb-2">كلمة المرور</label>
          <div className="relative">
            <FiLock className="absolute right-4 top-1/2 -translate-y-1/2 text-cyan-600/60 text-lg" />
            <input
              type={showPassword ? "text" : "password"}
              dir="ltr"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/60 border border-white/30 rounded-xl py-3 pr-12 pl-12 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
        >
          <button type="submit" disabled={submitting} className="w-full ripple-btn">
            <span className="transition"></span>
            <span className="gradient"></span>
            {submitting ? (
              <span className="label flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/60 border-t-transparent rounded-full inline-block animate-spin" />
                {mode === "login" ? "جاري تسجيل الدخول..." : "جاري إنشاء الحساب..."}
              </span>
            ) : (
              <span className="label">{mode === "login" ? "تسجيل الدخول" : "إنشاء حساب"}</span>
            )}
          </button>
        </motion.div>
      </form>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="mt-8 space-y-4"
      >
        <div className="flex items-center justify-center gap-2 text-gray-400 text-xs">
          <span className="h-px w-12 bg-gray-200" />
          أو
          <span className="h-px w-12 bg-gray-200" />
        </div>
        <button
          type="button"
          onClick={loginWithGoogle}
          className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-white/60 border border-white/30 text-gray-700 hover:bg-white/80 transition-all"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          تسجيل الدخول بواسطة Google
        </button>
      </motion.div>
    </motion.div>
  );
}
