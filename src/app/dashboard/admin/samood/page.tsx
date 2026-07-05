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
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center">
              <FiShield className="text-white text-lg" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">إدارة بيانات صمود</h1>
              <p className="text-sm text-gray-400">تعديل مؤشرات الصمود الشهرية</p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-3">
          {Object.entries(monthNames).map(([key, label]) => {
            const metric = metrics.find((m) => m.month_key === key);
            return (
              <motion.div key={key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-violet-400/10 flex items-center justify-center">
                      <FiShield className="text-violet-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold">{label}</h3>
                      {metric ? (
                        <p className="text-xs text-gray-400">الإنجاز: <span className="text-cyan-400">{metric.overall_percent}%</span> | المستهدف: <span className="text-emerald-400">{metric.target_percent}%</span></p>
                      ) : (
                        <p className="text-xs text-gray-500">لا توجد بيانات</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {metric ? (
                      <button onClick={() => { setEditKey(metric.id); setOverall(String(metric.overall_percent)); setTarget(String(metric.target_percent)); }} className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center text-gray-400 hover:text-white"><FiEdit2 /></button>
                    ) : (
                      <button onClick={() => handleAdd(key)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-500 text-white text-xs"><FiPlus /> إضافة</button>
                    )}
                  </div>
                </div>
                {editKey === metric?.id && (
                  <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">نسبة الإنجاز</label>
                      <input type="number" value={overall} onChange={(e) => setOverall(e.target.value)} className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-2 text-white outline-none" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">المستهدف</label>
                      <input type="number" value={target} onChange={(e) => setTarget(e.target.value)} className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-2 text-white outline-none" />
                    </div>
                    <div className="flex items-end gap-2">
                      <button onClick={() => handleSave(metric.id)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-white text-xs"><FiSave /></button>
                      <button onClick={() => setEditKey(null)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/20 text-gray-300 text-xs"><FiX /></button>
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
