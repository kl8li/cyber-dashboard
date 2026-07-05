"use client";

import { useAuth } from "@/app/providers";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import type { ReactNode } from "react";
import Loading from "@/components/ui/Loading";

export function AdminGuard({ children }: { children: ReactNode }) {
  const { isAdmin, isAuthLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthLoading && !isAdmin) {
      router.replace("/dashboard");
    }
  }, [isAuthLoading, isAdmin, router]);

  if (isAuthLoading) return <Loading className="py-20" />;

  if (!isAdmin) return null;

  return <>{children}</>;
}
