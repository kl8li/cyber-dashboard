"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../providers";
import Navbar from "@/components/dashboard/Navbar";
import Sidebar from "@/components/dashboard/Sidebar";
import Logo from "@/components/Logo";
import Loading from "@/components/ui/Loading";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isAuthLoading } = useAuth();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setSidebarOpen(false);
      else setSidebarOpen(true);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isAuthLoading && !user) router.replace("/");
  }, [isAuthLoading, user, router]);

  const toggleSidebar = useCallback(() => setSidebarOpen((prev) => !prev), []);
  const setCollapsed = useCallback((v: boolean) => setSidebarOpen(!v), []);

  if (isAuthLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center cyber-bg gap-4">
        <Logo size="lg" />
        <Loading className="py-2" />
        <p className="text-sm text-gray-500">جاري التحميل...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen flex cyber-bg">
      <Sidebar collapsed={!sidebarOpen} setCollapsed={setCollapsed} />
      <div className={`relative z-10 flex flex-col min-h-screen flex-1 transition-all duration-300 ${sidebarOpen ? "md:mr-[260px]" : "mr-0"}`}>
        <Navbar onMenuToggle={toggleSidebar} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
