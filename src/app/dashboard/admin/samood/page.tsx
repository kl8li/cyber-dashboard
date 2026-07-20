"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiShield, FiPlus, FiEdit2, FiSave, FiX } from "react-icons/fi";
import { createClient } from "@/lib/supabase/client";
import { AdminGuard } from "@/components/admin/AdminGuard";
import toast from "react-hot-toast";
import Loading from "@/components/ui/Loading";

const monthNames: Record<string, string> = {
  "2026-01": "يناير 2026", "2026-02": "فبراير 2026", "2026-03": "مارس 2026",
  "2026-04": "أبريل 2026", "2026-05": "مايو 2026", "2026-06": "يونيو 2026",
  "2026-07": "يوليو 2026", "2026-08": "أغسطس 2026", "2026-09": "سبتمبر 2026",
  "2026-10": "أكتوبر 2026", "2026-11": "نوفمبر 2026", "2026-12": "ديسمبر 2026",
};

export default function AdminSamoodPage() {
  const [metrics, setMetrics] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editKey, setEditKey] = useState<string | null>(null);
  const [overall, setOverall] = useState("");
  const [target, setTarget] = useState("");

  const getSupabase = () => createClient();

  const loadData = async () => {
    const supabase = getSupabase();
    const { data } = await supabase.from("samood_metrics").select("*").order("month_key");
    if (data) setMetrics(data);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const handleSave = async (id: string) => {
    const supabase = getSupabase();
    const { error } = await supabase.from("samood_metrics").update({
      overall_percent: parseFloat(overall),
      target_percent: parseFloat(target),
    }).eq("id", id);
    if (error) { toast.error("فشل التحديث"); return; }
    toast.success("تم التحديث");
    setEditKey(null);
    loadData();
  };

  const handleAdd = async (monthKey: string) => {
    const supabase = getSupabase();
    const { error } = await supabase.from("samood_metrics").insert([{
      month_key: monthKey,
      overall_percent: 0,
      target_percent: 0,
    }]);
    if (error) { toast.error("فشل الإضافة"); return; }
    toast.success("تمت الإضافة");
    loadData();
  };

  if (loading) return <Loading className="py-20" />;

  return (
    <AdminGuard>
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-status-success/10 flex items-center justify-center">
              <FiShield className="text-status-success text-lg" />
            </div>
            <div>
              <h1 className="dashboard-title">إدارة بيانات صمود</h1>
              <p className="text-sm text-gray-500">تعديل مؤشرات الصمود الشهرية</p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-3">
          {Object.entries(monthNames).map(([key, label]) => {
            const metric = metrics.find((m) => m.month_key === key);
            return (
              <motion.div key={key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-gray-400">
                      <FiShield />
                    </div>
                    <div>
                      <h3 className="text-white font-bold">{label}</h3>
                      {metric ? (
                        <p className="text-xs text-gray-500">الإنجاز: <span className="text-status-success">{metric.overall_percent}%</span> | المستهدف: <span className="text-status-info">{metric.target_percent}%</span></p>
                      ) : (
                        <p className="text-xs text-gray-600">لا توجد بيانات</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {metric ? (
                      <button onClick={() => { setEditKey(metric.id); setOverall(String(metric.overall_percent)); setTarget(String(metric.target_percent)); }} className="btn-icon"><FiEdit2 /></button>
                    ) : (
                      <button onClick={() => handleAdd(key)} className="btn-primary text-xs"><FiPlus /> إضافة</button>
                    )}
                  </div>
                </div>
                {editKey === metric?.id && (
                  <div className="mt-4 pt-4 border-t border-white/[0.04] grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="form-label">نسبة الإنجاز</label>
                      <input type="number" value={overall} onChange={(e) => setOverall(e.target.value)} className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">المستهدف</label>
                      <input type="number" value={target} onChange={(e) => setTarget(e.target.value)} className="form-input" />
                    </div>
                    <div className="flex items-end gap-2">
                      <button onClick={() => handleSave(metric.id)} className="btn-primary text-xs"><FiSave /></button>
                      <button onClick={() => setEditKey(null)} className="btn-secondary text-xs"><FiX /></button>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </AdminGuard>
  );
}
