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
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-status-info/10 flex items-center justify-center">
              <FiUsers className="text-status-info text-lg" />
            </div>
            <div>
              <h1 className="dashboard-title">إدارة المستخدمين</h1>
              <p className="text-sm text-gray-500">التحكم بصلاحيات المستخدمين</p>
            </div>
          </div>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20"><Loading /></div>
        ) : (
          <div className="glass overflow-hidden">
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>المستخدم</th>
                    <th>الصلاحية</th>
                    <th>تاريخ التسجيل</th>
                    <th>إجراء</th>
                  </tr>
                </thead>
                <tbody>
                  {profiles.map((profile) => (
                    <tr key={profile.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                            profile.role === "admin" ? "bg-status-success/20 text-status-success" : "bg-white/[0.06] text-gray-400"
                          }`}>
                            {profile.username?.[0] || "U"}
                          </div>
                          <span className="text-sm text-white">{profile.username}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${
                          profile.role === "admin" ? "badge-success" : "badge-info"
                        }`}>
                          {profile.role === "admin" ? "أدمن" : "مستخدم"}
                        </span>
                      </td>
                      <td className="text-sm text-gray-500">{formatDate(profile.created_at)}</td>
                      <td>
                        <button
                          onClick={() => toggleRole(profile)}
                          disabled={toggling === profile.id}
                          className="btn-ghost text-xs"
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
