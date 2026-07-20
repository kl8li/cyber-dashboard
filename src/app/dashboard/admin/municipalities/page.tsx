"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiGrid, FiPlus, FiEdit2, FiTrash2, FiPhone, FiUser, FiSave, FiX } from "react-icons/fi";
import { createClient } from "@/lib/supabase/client";
import { AdminGuard } from "@/components/admin/AdminGuard";
import Loading from "@/components/ui/Loading";
import toast from "react-hot-toast";

interface Municipality {
  id: string;
  name: string;
  mayor_name: string;
  mayor_phone: string;
  deputy1_name: string;
  deputy1_phone: string;
  deputy2_name: string;
  deputy2_phone: string;
}

export default function AdminMunicipalitiesPage() {
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    name: "", mayor_name: "", mayor_phone: "",
    deputy1_name: "", deputy1_phone: "",
    deputy2_name: "", deputy2_phone: "",
  });
  const getSupabase = () => createClient();

  const loadData = async (client?: ReturnType<typeof createClient>) => {
    const supabase = client || getSupabase();
    const { data } = await supabase.from("municipalities").select("*").order("name");
    if (data) setMunicipalities(data);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const refresh = () => {
    const supabase = getSupabase();
    loadData(supabase);
  };

  const handleSave = async (id: string) => {
    const supabase = getSupabase();
    const { error } = await supabase.from("municipalities").update(form).eq("id", id);
    if (error) { toast.error("فشل التحديث"); return; }
    toast.success("تم التحديث");
    setEditId(null);
    refresh();
  };

  const handleAdd = async () => {
    if (!form.name) { toast.error("اسم البلدية مطلوب"); return; }
    const supabase = getSupabase();
    const { error } = await supabase.from("municipalities").insert([form]);
    if (error) { toast.error("فشل الإضافة"); return; }
    toast.success("تمت الإضافة");
    setShowAdd(false);
    setForm({ name: "", mayor_name: "", mayor_phone: "", deputy1_name: "", deputy1_phone: "", deputy2_name: "", deputy2_phone: "" });
    refresh();
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`حذف ${name}؟`)) return;
    const supabase = getSupabase();
    const { error } = await supabase.from("municipalities").delete().eq("id", id);
    if (error) { toast.error("فشل الحذف"); return; }
    toast.success("تم الحذف");
    refresh();
  };

  if (loading) return <Loading className="py-20" />;

  return (
    <AdminGuard>
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-status-success/10 flex items-center justify-center">
                <FiGrid className="text-status-success text-lg" />
              </div>
              <div>
                <h1 className="dashboard-title">إدارة البلديات</h1>
                <p className="text-sm text-gray-500">إضافة وتعديل وحذف البلديات</p>
              </div>
            </div>
            <button onClick={() => setShowAdd(!showAdd)} className="btn-primary text-sm">
              <FiPlus /> إضافة بلدية
            </button>
          </div>
        </motion.div>

        {showAdd && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="glass p-5 space-y-4">
            <h3 className="card-title">بلدية جديدة</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="اسم البلدية *" className="form-input" />
              <input value={form.mayor_name} onChange={(e) => setForm({ ...form, mayor_name: e.target.value })} placeholder="رئيس البلدية" className="form-input" />
              <input value={form.mayor_phone} onChange={(e) => setForm({ ...form, mayor_phone: e.target.value })} placeholder="جوال الرئيس" className="form-input" />
              <input value={form.deputy1_name} onChange={(e) => setForm({ ...form, deputy1_name: e.target.value })} placeholder="نائب أول" className="form-input" />
              <input value={form.deputy1_phone} onChange={(e) => setForm({ ...form, deputy1_phone: e.target.value })} placeholder="جوال النائب الأول" className="form-input" />
              <input value={form.deputy2_name} onChange={(e) => setForm({ ...form, deputy2_name: e.target.value })} placeholder="نائب ثاني" className="form-input" />
              <input value={form.deputy2_phone} onChange={(e) => setForm({ ...form, deputy2_phone: e.target.value })} placeholder="جوال النائب الثاني" className="form-input" />
            </div>
            <div className="flex gap-2">
              <button onClick={handleAdd} className="btn-primary">حفظ</button>
              <button onClick={() => setShowAdd(false)} className="btn-secondary">إلغاء</button>
            </div>
          </motion.div>
        )}

        <div className="space-y-3">
          {municipalities.map((m) => (
            <motion.div key={m.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-5">
              {editId === m.id ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input defaultValue={m.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="form-input" />
                    <input defaultValue={m.mayor_name} onChange={(e) => setForm({ ...form, mayor_name: e.target.value })} className="form-input" />
                    <input defaultValue={m.mayor_phone} onChange={(e) => setForm({ ...form, mayor_phone: e.target.value })} className="form-input" />
                    <input defaultValue={m.deputy1_name} onChange={(e) => setForm({ ...form, deputy1_name: e.target.value })} className="form-input" />
                    <input defaultValue={m.deputy1_phone} onChange={(e) => setForm({ ...form, deputy1_phone: e.target.value })} className="form-input" />
                    <input defaultValue={m.deputy2_name} onChange={(e) => setForm({ ...form, deputy2_name: e.target.value })} className="form-input" />
                    <input defaultValue={m.deputy2_phone} onChange={(e) => setForm({ ...form, deputy2_phone: e.target.value })} className="form-input" />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setForm({ name: m.name, mayor_name: m.mayor_name, mayor_phone: m.mayor_phone, deputy1_name: m.deputy1_name, deputy1_phone: m.deputy1_phone, deputy2_name: m.deputy2_name, deputy2_phone: m.deputy2_phone }); handleSave(m.id); }} className="btn-primary text-xs"><FiSave /> حفظ</button>
                    <button onClick={() => setEditId(null)} className="btn-secondary text-xs"><FiX /> إلغاء</button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-gray-400">
                      <FiGrid />
                    </div>
                    <div>
                      <h3 className="text-white font-bold">{m.name}</h3>
                      <p className="text-xs text-gray-500 flex items-center gap-1"><FiUser className="text-gray-400" /> {m.mayor_name} | <FiPhone className="text-gray-400" /> {m.mayor_phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => { setEditId(m.id); setForm({ name: m.name, mayor_name: m.mayor_name, mayor_phone: m.mayor_phone, deputy1_name: m.deputy1_name, deputy1_phone: m.deputy1_phone, deputy2_name: m.deputy2_name, deputy2_phone: m.deputy2_phone }); }} className="btn-icon"><FiEdit2 /></button>
                    <button onClick={() => handleDelete(m.id, m.name)} className="btn-icon text-status-danger"><FiTrash2 /></button>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </AdminGuard>
  );
}
