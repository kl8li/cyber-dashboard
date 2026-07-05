"use client";

import { ThemeProvider } from "next-themes";
import { useState, createContext, useContext, useCallback, useEffect, useRef, type ReactNode } from "react";
import { ReportProvider } from "@/context/ReportContext";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

interface Profile {
  id: string;
  username: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  isAdmin: boolean;
  isAuthLoading: boolean;
  login: (email: string, password: string) => Promise<string | null>;
  loginWithGoogle: () => Promise<void>;
  register: (email: string, password: string, username?: string) => Promise<string | null>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  isAdmin: false,
  isAuthLoading: true,
  login: async () => null,
  loginWithGoogle: async () => {},
  register: async () => null,
  logout: async () => {},
  refreshProfile: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export function Providers({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const supabaseRef = useRef<ReturnType<typeof createClient> | null>(null);
  const getSupabase = useCallback(() => {
    if (!supabaseRef.current) {
      supabaseRef.current = createClient();
    }
    return supabaseRef.current;
  }, []);

  const fetchProfile = useCallback(async (userId: string, userMeta?: { role?: string; username?: string }) => {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from("profiles")
      .select("id, username, role")
      .eq("id", userId)
      .maybeSingle();

    console.log("[fetchProfile] userId:", userId, "| data:", data, "| error:", error);

    if (data) {
      if (userMeta?.role === "admin" && data.role !== "admin") {
        await supabase.from("profiles").update({ role: "admin" }).eq("id", userId);
        setProfile({ ...data, role: "admin" });
      } else {
        setProfile(data);
      }
    } else {
      const role = userMeta?.role === "admin" ? "admin" : "user";
      const username = userMeta?.username || "";
      const newProfile = { id: userId, username, role };
      console.log("[fetchProfile] creating local profile:", newProfile);
      setProfile(newProfile);
      await supabase.from("profiles").insert(newProfile).maybeSingle();
    }
  }, [getSupabase]);

  useEffect(() => {
    getSupabase().auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setUser(user);
        fetchProfile(user.id, { role: user.user_metadata?.role, username: user.user_metadata?.username });
      }
      setIsAuthLoading(false);
    });

    const { data: { subscription } } = getSupabase().auth.onAuthStateChange((_event, session) => {
      const u = session?.user ?? null;
      setUser(u);
      if (u) {
        fetchProfile(u.id, { role: u.user_metadata?.role, username: u.user_metadata?.username });
      } else {
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, [getSupabase, fetchProfile]);

  const login = useCallback(async (email: string, password: string) => {
    const { error } = await getSupabase().auth.signInWithPassword({ email, password });
    return error?.message ?? null;
  }, [getSupabase]);

  const loginWithGoogle = useCallback(async () => {
    await getSupabase().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  }, [getSupabase]);

  const register = useCallback(async (email: string, password: string, username?: string) => {
    const { error } = await getSupabase().auth.signUp({
      email,
      password,
      options: username ? { data: { username } } : undefined,
    });
    return error?.message ?? null;
  }, [getSupabase]);

  const logout = useCallback(async () => {
    await getSupabase().auth.signOut();
    setUser(null);
    setProfile(null);
  }, [getSupabase]);

  const refreshProfile = useCallback(async () => {
    if (user) fetchProfile(user.id, { role: user.user_metadata?.role, username: user.user_metadata?.username });
  }, [user, fetchProfile]);

  const isAdmin = profile?.role === "admin";

  console.log("[Auth] user:", user?.email, "| profile:", profile, "| isAdmin:", isAdmin);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <AuthContext.Provider value={{ user, profile, isAdmin, isAuthLoading, login, loginWithGoogle, register, logout, refreshProfile }}>
        <ReportProvider>{children}</ReportProvider>
      </AuthContext.Provider>
    </ThemeProvider>
  );
}
