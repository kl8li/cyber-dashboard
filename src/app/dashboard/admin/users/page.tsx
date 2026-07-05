"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiUsers } from "react-icons/fi";
import { createClient } from "@/lib/supabase/client";
import { AdminGuard } from "@/components/admin/AdminGuard";
import toast from "react-hot-toast";
import Loading from "@/components/ui/Loading";

interface Profile {
  id: string;
  username: string;
  role: string;
  created_at: string;
}

export default function AdminUsersPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState<string | null>(null);

  const getSupabase = () => createClient();

  const loadProfiles = async () => {
    const supabase = getSupabase();
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setProfiles(data);
    setLoading(false);
  };

  useEffect(() => { loadProfiles(); }, []);

  const toggleRole = async (profile: Profile) => {
    const newRole = profile.role === "admin" ? "user" : "admin";
    setToggling(profile.id);
    const supabase = getSupabase();
    const { error } = await supabase
      .from("profiles")
      .update({ role: newRole })
      .eq("id", profile.id);

    setToggling(null);
    if (error) {
      toast.error("فشل تحديث الصلاحية — قد تحتاج صلاحية أعلى");
    } else {
      toast.success(`تم تغيير صلاحية ${profile.username} إلى ${newRole === "admin" ? "أدمن" : "مستخدم"}`);
      loadProfiles();
    }
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString("ar-SA", { year: "numeric", month: "short", day: "numeric" });
  };

  return (
    <AdminGuard>
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
              <FiUsers className="text-white text-lg" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">إدارة المستخدمين</h1>
              <p className="text-sm text-gray-400">التحكم بصلاحيات المستخدمين</p>
            </div>
          </div>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20"><Loading /></div>
        ) : (
          <div className="glass rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="px-6 py-4 text-sm font-bold text-gray-300">المستخدم</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-300">الصلاحية</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-300">تاريخ التسجيل</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-300">إجراء</th>
                  </tr>
                </thead>
                <tbody>
                  {profiles.map((profile) => (
                    <tr key={profile.id} className="border-b border-white/10 last:border-0 hover:bg-white/15 transition-all">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                            profile.role === "admin" ? "bg-gradient-to-br from-cyan-400 to-blue-500" : "bg-gradient-to-br from-emerald-400 to-teal-500"
                          }`}>
                            {profile.username?.[0] || "U"}
                          </div>
                          <span className="text-sm text-white">{profile.username}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-3 py-1 rounded-full ${
                          profile.role === "admin"
                            ? "bg-cyan-400/10 text-cyan-400"
                            : "bg-emerald-400/10 text-emerald-400"
                        }`}>
                          {profile.role === "admin" ? "أدمن" : "مستخدم"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-400">{formatDate(profile.created_at)}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => toggleRole(profile)}
                          disabled={toggling === profile.id}
                          className="text-xs px-4 py-2 rounded-lg border border-white/20 text-gray-300 hover:bg-white/20 transition-all disabled:opacity-50"
                        >
                          {toggling === profile.id
                            ? "جاري..."
                            : profile.role === "admin"
                              ? "إزالة الصلاحية"
                              : "ترقية إلى أدمن"
                          }
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AdminGuard>
  );
}
