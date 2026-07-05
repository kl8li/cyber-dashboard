"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import ParticlesBackground from "@/components/login/ParticlesBackground";
import LoginForm from "@/components/login/LoginForm";
import Logo from "@/components/Logo";
import { useAuth } from "./providers";
import { useRouter } from "next/navigation";

const BG_PATH = "/images/site/bg-login.png";

export default function LoginPage() {
  const { user } = useAuth();
  const router = useRouter();
  const redirected = useRef(false);
  const [bgError, setBgError] = useState(false);
  const [bgLoaded, setBgLoaded] = useState(false);

  useEffect(() => {
    if (user && !redirected.current) {
      redirected.current = true;
      router.replace("/dashboard");
    }
  }, [user, router]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const img = new Image();
      img.onload = () => setBgLoaded(true);
      img.onerror = () => {
        setBgError(true);
      };
      img.src = BG_PATH;
    }
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {bgLoaded && !bgError && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${BG_PATH})` }}
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a1628]/50" />
          <div className="absolute inset-0 cyber-grid opacity-25" />
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-400/20 rounded-full blur-[180px]" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/18 rounded-full blur-[160px]" />
            <div className="absolute -top-20 right-1/3 w-[300px] h-[300px] bg-saudi-green/15 rounded-full blur-[120px]" />
          </div>
          <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(34,211,238,0.06)] pointer-events-none" />
        </>
      )}

      <ParticlesBackground />

      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div className="animate-scan w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
      </div>

      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-l from-saudi-green via-white to-saudi-green z-10" />

      {/* Split-screen layout */}
      <div className="relative z-10 min-h-screen flex">
        {/* Left side - Login form */}
        <div className="w-full lg:w-[45%] flex flex-col justify-center items-center p-6 lg:p-12 relative">
          <div className="blob" />
          <div className="w-full max-w-md relative z-[2]">
            <div className="text-center mb-8 lg:hidden">
              <div className="flex justify-center mb-4">
                <Logo size="xl" />
              </div>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs text-cyan-400 mb-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-saudi-green animate-pulse-glow" />
                <span>نظام القيادة والتحكم - أمني</span>
                <span className="w-1.5 h-1.5 rounded-full bg-saudi-green animate-pulse-glow" />
              </motion.div>
            </div>
            <LoginForm />
          </div>
        </div>

        {/* Right side - Branding */}
        <div className="hidden lg:flex lg:w-[55%] flex-col justify-center px-16 relative">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-xl"
          >
            <div className="mb-6">
              <Logo size="xl" />
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              نظام القيادة والتحكم
            </h1>

            <p className="text-gray-300/80 text-base md:text-lg leading-relaxed">
              مرحباً بك في نظام القيادة والتحكم الرقمي. منصتك المتكاملة لإدارة العمليات، ومتابعة المؤشرات الحيوية، واتخاذ القرارات الاستراتيجية الفورية بناءً على تحليلات دقيقة وبيانات لحظية موحدة تهدف لرفع الكفاءة التشغيلية والسيطرة الكاملة.
            </p>

            <div className="mt-12 flex items-center gap-2 text-gray-400/60 text-sm">
              <span className="w-8 h-px bg-white/20" />
              <span>جميع الحقوق محفوظة &copy; 2026</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
