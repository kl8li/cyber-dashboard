"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../providers";
import Navbar from "@/components/dashboard/Navbar";
import Logo from "@/components/Logo";
import Loading from "@/components/ui/Loading";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isAuthLoading } = useAuth();
  const router = useRouter();
  const [bgError, setBgError] = useState(false);

  useEffect(() => {
    if (!isAuthLoading && !user) router.replace("/");
  }, [isAuthLoading, user, router]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const img = new Image();
      img.onerror = () => {
        setBgError(true);
      };
      img.src = "/images/backgrounds/الخلفية الجديد 1.jpg";
    }
  }, []);

  if (isAuthLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#DBDBDB] gap-6">
        <Logo size="lg" />
        <Loading className="py-2" />
        <p className="text-sm text-gray-500">جاري التحميل...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col bg-[#DBDBDB] dashboard-light">
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
