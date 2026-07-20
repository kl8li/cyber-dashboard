"use client";

import { useState, useRef, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  FiGrid, FiFileText, FiInfo, FiPaperclip, FiPlus, FiTrash2, FiEye,
  FiUsers, FiPhone, FiUser, FiCalendar, FiDownload, FiImage, FiChevronRight,
} from "react-icons/fi";
import Link from "next/link";
import { getMunicipality, type Municipality } from "@/data/municipalities";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/app/providers";
import toast from "react-hot-toast";
import Loading from "@/components/ui/Loading";

interface Report {
  id: string;
  title: string;
  content: string;
  author: string;
  created_at: string;
  attachments: { id: string; file_name: string; file_type: string; file_url: string; file_size: number }[];
}

interface Attachment {
  id: string;
  type: "image" | "document";
  name: string;
  url: string;
  size: number;
}

const tabs = [
  { id: "reports", label: "التقارير", icon: FiFileText },
  { id: "info", label: "المعلومات", icon: FiInfo },
  { id: "attachments", label: "المرفقات", icon: FiPaperclip },
];

export default function MunicipalityDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const municipality = getMunicipality(id);
  const { isAdmin } = useAuth();
  const supabase = createClient();

  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("reports");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [previewReport, setPreviewReport] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadReports = async () => {
    const { data } = await supabase
      .from("reports")
      .select("*, report_files(*)")
      .eq("municipality_id", id)
      .order("created_at", { ascending: false });
    if (data) setReports(data as any);
    setLoading(false);
  };

  useEffect(() => { loadReports(); }, [id]);

  if (!municipality) {
    return (
      <div className="text-center py-20">
        <FiGrid className="text-4xl text-gray-600 mx-auto mb-3" />
        <p className="text-gray-400">البلدية غير موجودة</p>
        <Link href="/dashboard/municipalities" className="text-emerald-400 hover:underline text-sm mt-2 inline-block">
          العودة إلى قائمة البلديات
        </Link>
      </div>
    );
  }

  const STORAGE_BUCKET = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET || "report-attachments";

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      const filePath = `reports/${Date.now()}_${file.name}`;
      const { data, error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(filePath, file);
      if (error || !data) {
        toast.error(`فشل رفع الملف: ${file.name}`);
        continue;
      }
      const { data: { publicUrl } } = supabase.storage
        .from(STORAGE_BUCKET)
        .getPublicUrl(data.path);
      const fileType: "image" | "document" = file.type.startsWith("image/") ? "image" : "document";
      setAttachments((prev) => [
        ...prev,
        { id: crypto.randomUUID(), type: fileType, name: file.name, url: publicUrl, size: file.size },
      ]);
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !author.trim()) return;
    setSubmitting(true);

    const { data: report, error } = await supabase
      .from("reports")
      .insert([{ municipality_id: id, title: title.trim(), content: content.trim(), author: author.trim() }])
      .select()
      .single();

    if (error) {
      toast.error("فشل حفظ التقرير");
      setSubmitting(false);
      return;
    }

    if (attachments.length > 0 && report) {
      const fileRecords = attachments.map((att) => ({
        report_id: report.id,
        file_name: att.name,
        file_type: att.type === "image" ? "image" : "document",
        file_url: att.url,
        file_size: att.size,
      }));
      await supabase.from("report_files").insert(fileRecords);
    }

    toast.success("تم إضافة التقرير");
    setTitle("");
    setContent("");
    setAuthor("");
    setAttachments([]);
    setShowForm(false);
    setSubmitting(false);
    loadReports();
  };

  const handleDelete = async (reportId: string) => {
    if (!confirm("حذف التقرير؟")) return;
    const { error } = await supabase.from("reports").delete().eq("id", reportId);
    if (error) { toast.error("فشل الحذف"); return; }
    toast.success("تم الحذف");
    loadReports();
  };

  const allAttachments = reports.flatMap((r) => r.attachments || []);

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString("ar-SA", { year: "numeric", month: "long", day: "numeric" });
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3">
          <Link href="/dashboard/municipalities" className="w-9 h-9 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-all">
            <FiChevronRight className="text-lg" />
          </Link>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
            <FiGrid className="text-white text-lg" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{municipality.name}</h1>
            <p className="text-sm text-gray-400">مركز إدارة الأزمات والطوارئ - حفر الباطن</p>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-white/5 pb-1 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-medium transition-all shrink-0 ${
                isActive
                  ? "bg-emerald-400/10 text-emerald-400 border-b-2 border-emerald-400"
                  : "text-gray-400 hover:text-white hover:bg-white/15"
              }`}
            >
              <Icon className="text-sm" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ===== TAB: REPORTS ===== */}
      {activeTab === "reports" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">{reports.length} تقرير</p>
            {isAdmin && (
              <button
                onClick={() => setShowForm(!showForm)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-medium hover:shadow-lg hover:shadow-emerald-500/20 transition-all"
              >
                <FiPlus />
                {showForm ? "إلغاء" : "إضافة تقرير"}
              </button>
            )}
          </div>

          {showForm && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-5 space-y-4">
              <h3 className="text-white font-bold">تقرير جديد</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400 mb-1.5 block">عنوان التقرير</label>
                  <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="أدخل عنوان التقرير" className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:border-emerald-400/30 outline-none" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1.5 block">محتوى التقرير</label>
                  <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={5} placeholder="أدخل محتوى التقرير..." className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:border-emerald-400/30 outline-none resize-none" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1.5 block">اسم الكاتب</label>
                  <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="أدخل اسم الكاتب" className="w-full bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:border-emerald-400/30 outline-none" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1.5 block">المرفقات</label>
                  <input ref={fileInputRef} type="file" multiple accept="image/*,.pdf,.docx,.doc" onChange={handleFileUpload} className="hidden" />
                  <button type="button" onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/15 border border-white/20 text-sm text-gray-300 hover:bg-white/25 transition-all"><FiPaperclip /> إضافة ملفات</button>
                  {attachments.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {attachments.map((att) => (
                        <div key={att.id} className="flex items-center gap-2 bg-white/15 rounded-lg px-3 py-1.5 text-xs text-gray-300">
                          {att.type === "image" ? <FiImage className="text-emerald-400" /> : <FiFileText className="text-cyan-400" />}
                          <span className="truncate max-w-[150px]">{att.name}</span>
                          <button type="button" onClick={() => removeAttachment(att.id)} className="text-red-400 hover:text-red-300"><FiTrash2 className="text-xs" /></button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <button type="submit" disabled={submitting} className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold hover:shadow-lg hover:shadow-emerald-500/20 transition-all">
                  {submitting ? "جاري الحفظ..." : "حفظ التقرير"}
                </button>
              </form>
            </motion.div>
          )}

          {loading ? (
            <Loading className="py-16" />
          ) : reports.length === 0 && !showForm ? (
            <div className="text-center py-16">
              <FiFileText className="text-4xl text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">لا توجد تقارير بعد</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reports.map((report) => (
                <motion.div key={report.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-5 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-bold text-base">{report.title}</h3>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                        <span className="flex items-center gap-1"><FiUser className="text-emerald-400" /> {report.author}</span>
                        <span className="flex items-center gap-1"><FiCalendar className="text-cyan-400" /> {formatDate(report.created_at)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => setPreviewReport(previewReport === report.id ? null : report.id)} className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/25 transition-all"><FiEye /></button>
                      {isAdmin && (
                        <button onClick={() => handleDelete(report.id)} className="w-8 h-8 rounded-lg bg-red-400/5 flex items-center justify-center text-red-400 hover:bg-red-400/20 transition-all"><FiTrash2 /></button>
                      )}
                    </div>
                  </div>

                  {previewReport === report.id && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="pt-3 border-t border-white/5 space-y-4">
                      <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{report.content}</p>
                      {report.attachments && report.attachments.length > 0 && (
                        <div>
                          <p className="text-xs text-gray-400 mb-2 flex items-center gap-1"><FiPaperclip /> المرفقات ({report.attachments.length})</p>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {report.attachments.map((att) => (
                              <div key={att.id}>
                                {att.file_type === "image" ? (
                                  <a href={att.file_url} target="_blank" rel="noopener noreferrer" className="block">
                                    <div className="aspect-video rounded-xl overflow-hidden bg-white/15">
                                      <img src={att.file_url} alt={att.file_name} className="w-full h-full object-cover" />
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1 truncate">{att.file_name}</p>
                                  </a>
                                ) : (
                                  <a href={att.file_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-3 rounded-xl bg-white/15 hover:bg-white/25 transition-all">
                                    <FiFileText className="text-cyan-400 shrink-0" />
                                    <div className="min-w-0">
                                      <p className="text-xs text-white truncate">{att.file_name}</p>
                                      <p className="text-[10px] text-gray-500">{formatSize(att.file_size)}</p>
                                    </div>
                                    <FiDownload className="text-gray-500 shrink-0" />
                                  </a>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===== TAB: INFO ===== */}
      {activeTab === "info" && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 space-y-6">
          <h3 className="text-white font-bold text-lg flex items-center gap-2"><FiInfo className="text-emerald-400" /> معلومات البلدية</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1"><p className="text-xs text-gray-400">اسم البلدية</p><p className="text-white font-bold text-lg">{municipality.name}</p></div>
            <div className="space-y-1"><p className="text-xs text-gray-400">المنطقة</p><p className="text-white font-bold">حفر الباطن</p></div>
          </div>
          <div className="border-t border-white/5 pt-6 space-y-5">
            <h4 className="text-sm text-cyan-400 font-bold flex items-center gap-2"><FiUsers /> رئيس البلدية</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-400/10 flex items-center justify-center"><FiUser className="text-emerald-400" /></div>
                <div><p className="text-xs text-gray-400">الاسم</p><p className="text-white font-medium">{municipality.mayor.name}</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center"><FiPhone className="text-cyan-400" /></div>
                <div><p className="text-xs text-gray-400">رقم الجوال</p><p dir="ltr" className="text-white font-medium">{municipality.mayor.phone}</p></div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 pt-6 space-y-5">
            <h4 className="text-sm text-emerald-400 font-bold flex items-center gap-2"><FiUsers /> نائب أول</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-4">
              <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-emerald-400/10 flex items-center justify-center"><FiUser className="text-emerald-400" /></div><div><p className="text-xs text-gray-400">الاسم</p><p className="text-white font-medium">{municipality.deputy1.name}</p></div></div>
              <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center"><FiPhone className="text-cyan-400" /></div><div><p className="text-xs text-gray-400">رقم الجوال</p><p dir="ltr" className="text-white font-medium">{municipality.deputy1.phone}</p></div></div>
            </div>
          </div>
          <div className="border-t border-white/5 pt-6 space-y-5">
            <h4 className="text-sm text-amber-400 font-bold flex items-center gap-2"><FiUsers /> نائب ثاني</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-4">
              <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-emerald-400/10 flex items-center justify-center"><FiUser className="text-emerald-400" /></div><div><p className="text-xs text-gray-400">الاسم</p><p className="text-white font-medium">{municipality.deputy2.name}</p></div></div>
              <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center"><FiPhone className="text-cyan-400" /></div><div><p className="text-xs text-gray-400">رقم الجوال</p><p dir="ltr" className="text-white font-medium">{municipality.deputy2.phone}</p></div></div>
            </div>
          </div>
        </motion.div>
      )}

      {/* ===== TAB: ATTACHMENTS ===== */}
      {activeTab === "attachments" && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 space-y-4">
          <h3 className="text-white font-bold text-lg flex items-center gap-2"><FiPaperclip className="text-emerald-400" /> جميع المرفقات</h3>
          {allAttachments.length === 0 ? (
            <div className="text-center py-12">
              <FiPaperclip className="text-4xl text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">لا توجد مرفقات</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs text-gray-400 pb-2 border-b border-white/5">
                <span className="flex items-center gap-1"><FiImage /> صور ({allAttachments.filter((a) => a.file_type === "image").length})</span>
                <span className="flex items-center gap-1"><FiFileText /> مستندات ({allAttachments.filter((a) => a.file_type === "document").length})</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
                {allAttachments.map((att) => (
                  <div key={att.id}>
                    {att.file_type === "image" ? (
                      <a href={att.file_url} target="_blank" rel="noopener noreferrer" className="block group">
                        <div className="aspect-square rounded-xl overflow-hidden bg-white/15">
                          <img src={att.file_url} alt={att.file_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        </div>
                        <p className="text-xs text-gray-400 mt-1 truncate">{att.file_name}</p>
                        <p className="text-[10px] text-gray-500">{formatSize(att.file_size)}</p>
                      </a>
                    ) : (
                      <a href={att.file_url} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/15 hover:bg-white/25 transition-all text-center group">
                        <FiFileText className="text-2xl text-cyan-400" />
                        <p className="text-xs text-white truncate w-full">{att.file_name}</p>
                        <p className="text-[10px] text-gray-500">{formatSize(att.file_size)}</p>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
