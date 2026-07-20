"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiShield,
  FiTarget,
  FiTrendingUp,
  FiCheckCircle,
  FiAlertCircle,
  FiCalendar,
} from "react-icons/fi";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import AnimatedCounter from "@/components/samood/AnimatedCounter";
import ProgressBar from "@/components/samood/ProgressBar";

interface MonthlyData {
  overall: number;
  target: number;
  pieData: { name: string; value: number; color: string }[];
  domains: { name: string; value: number; target: number; status: string; statusText: string }[];
}

const monthlyData: Record<string, MonthlyData | null> = {
  "2026-01": { overall: 25, target: 30, pieData: [{ name: "محقق", value: 10, color: "#22C55E" }, { name: "متقدم", value: 15, color: "#3B82F6" }, { name: "جزئي", value: 20, color: "#F59E0B" }, { name: "مخطط", value: 30, color: "#64748B" }, { name: "غير محقق", value: 25, color: "#EF4444" }], domains: [{ name: "الحوكمة والاستراتيجية", value: 40, target: 100, status: "🔴", statusText: "غير محقق" }, { name: "استمرارية الأعمال", value: 25, target: 100, status: "🔴", statusText: "غير محقق" }, { name: "إدارة الطوارئ والأزمات", value: 30, target: 100, status: "🔴", statusText: "غير محقق" }, { name: "إدارة المخاطر", value: 20, target: 100, status: "🔴", statusText: "غير محقق" }] },
  "2026-02": { overall: 35, target: 40, pieData: [{ name: "محقق", value: 15, color: "#22C55E" }, { name: "متقدم", value: 20, color: "#3B82F6" }, { name: "جزئي", value: 25, color: "#F59E0B" }, { name: "مخطط", value: 25, color: "#64748B" }, { name: "غير محقق", value: 15, color: "#EF4444" }], domains: [{ name: "الحوكمة والاستراتيجية", value: 50, target: 100, status: "🔴", statusText: "غير محقق" }, { name: "استمرارية الأعمال", value: 38, target: 100, status: "🔴", statusText: "غير محقق" }, { name: "إدارة الطوارئ والأزمات", value: 42, target: 100, status: "🔴", statusText: "غير محقق" }, { name: "إدارة المخاطر", value: 30, target: 100, status: "🔴", statusText: "غير محقق" }] },
  "2026-03": { overall: 45, target: 50, pieData: [{ name: "محقق", value: 25, color: "#22C55E" }, { name: "متقدم", value: 20, color: "#3B82F6" }, { name: "جزئي", value: 25, color: "#F59E0B" }, { name: "مخطط", value: 18, color: "#64748B" }, { name: "غير محقق", value: 12, color: "#EF4444" }], domains: [{ name: "الحوكمة والاستراتيجية", value: 60, target: 100, status: "🟠", statusText: "محقق بشكل جزئي" }, { name: "استمرارية الأعمال", value: 48, target: 100, status: "🟠", statusText: "محقق بشكل جزئي" }, { name: "إدارة الطوارئ والأزمات", value: 52, target: 100, status: "🟠", statusText: "محقق بشكل جزئي" }, { name: "إدارة المخاطر", value: 38, target: 100, status: "🔴", statusText: "غير محقق" }] },
  "2026-04": { overall: 54, target: 55, pieData: [{ name: "محقق", value: 30, color: "#22C55E" }, { name: "متقدم", value: 26, color: "#3B82F6" }, { name: "جزئي", value: 20, color: "#F59E0B" }, { name: "مخطط", value: 16, color: "#64748B" }, { name: "غير محقق", value: 8, color: "#EF4444" }], domains: [{ name: "الحوكمة والاستراتيجية", value: 75, target: 100, status: "🟡", statusText: "محقق بشكل متقدم" }, { name: "استمرارية الأعمال", value: 62, target: 100, status: "🟡", statusText: "محقق بشكل متقدم" }, { name: "إدارة الطوارئ والأزمات", value: 65, target: 100, status: "🟡", statusText: "محقق بشكل متقدم" }, { name: "إدارة المخاطر", value: 50, target: 100, status: "🟠", statusText: "محقق بشكل جزئي" }] },
  "2026-05": { overall: 57, target: 60, pieData: [{ name: "محقق", value: 35, color: "#22C55E" }, { name: "متقدم", value: 28, color: "#3B82F6" }, { name: "جزئي", value: 20, color: "#F59E0B" }, { name: "مخطط", value: 12, color: "#64748B" }, { name: "غير محقق", value: 5, color: "#EF4444" }], domains: [{ name: "الحوكمة والاستراتيجية", value: 82, target: 100, status: "🟢", statusText: "محقق بشكل متكامل" }, { name: "استمرارية الأعمال", value: 68, target: 100, status: "🟡", statusText: "محقق بشكل متقدم" }, { name: "إدارة الطوارئ والأزمات", value: 75, target: 100, status: "🟡", statusText: "محقق بشكل متقدم" }, { name: "إدارة المخاطر", value: 55, target: 100, status: "🟠", statusText: "محقق بشكل جزئي" }] },
  "2026-06": null, "2026-07": null, "2026-08": null, "2026-09": null, "2026-10": null, "2026-11": null, "2026-12": null,
};

const globalOverall = 58;

const chartData = [
  { month: "ديسمبر", target: 60, actual: null },
  { month: "نوفمبر", target: 58, actual: null },
  { month: "أكتوبر", target: 56, actual: null },
  { month: "سبتمبر", target: 54, actual: null },
  { month: "أغسطس", target: 52, actual: null },
  { month: "يوليو", target: 49, actual: null },
  { month: "يونيو", target: 47, actual: null },
  { month: "مايو", target: 44, actual: 57 },
  { month: "أبريل", target: 41, actual: 54 },
  { month: "مارس", target: 38, actual: 45 },
  { month: "فبراير", target: 34, actual: 35 },
  { month: "يناير", target: 31, actual: 25 },
];

const monthLabels: Record<string, string> = {
  "2026-01": "يناير 2026", "2026-02": "فبراير 2026", "2026-03": "مارس 2026",
  "2026-04": "أبريل 2026", "2026-05": "مايو 2026", "2026-06": "يونيو 2026",
  "2026-07": "يوليو 2026", "2026-08": "أغسطس 2026", "2026-09": "سبتمبر 2026",
  "2026-10": "أكتوبر 2026", "2026-11": "نوفمبر 2026", "2026-12": "ديسمبر 2026",
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="glass p-3 text-sm space-y-1">
        <p className="text-gray-500 text-xs">{label}</p>
        {payload.map((entry: any, i: number) => {
          if (entry.value == null) return null;
          return (
            <p key={i} className="font-bold" style={{ color: entry.color }}>
              {entry.name}: {entry.value}%
            </p>
          );
        })}
      </div>
    );
  }
  return null;
};

export default function SamoodPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "analytics">("overview");
  const [selectedMonth, setSelectedMonth] = useState("2026-05");

  const data = monthlyData[selectedMonth];
  const hasData = data !== null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-status-success/10 flex items-center justify-center">
            <FiShield className="text-status-success text-lg" />
          </div>
          <div className="flex-1">
            <h1 className="dashboard-title">مؤشر صمود</h1>
            <p className="text-sm text-gray-500">نظام قياس نضج إدارة الأزمات والطوارئ</p>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          {[
            { id: "overview" as const, label: "النظرة العامة" },
            { id: "analytics" as const, label: "التحليلات" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-white/[0.06] text-white border border-white/[0.12]"
                  : "text-gray-500 hover:text-white border border-transparent hover:border-white/[0.06]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </motion.div>

      {activeTab === "overview" ? (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
          <motion.div variants={itemVariants} className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar">
            <FiCalendar className="text-gray-600 shrink-0" />
            {Object.entries(monthLabels).map(([key, label]) => {
              const isActive = key === selectedMonth;
              const isAvailable = monthlyData[key] !== null;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedMonth(key)}
                  className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-white/[0.06] text-white border border-white/[0.12]"
                      : isAvailable
                      ? "text-gray-400 hover:text-white border border-white/[0.06] hover:border-white/[0.12]"
                      : "text-gray-700 border border-transparent"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </motion.div>

          {hasData ? (
            <>
              <motion.div key={selectedMonth} variants={itemVariants} className="glass-premium p-6 md:p-8 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-l from-status-success via-status-info to-transparent" />
                <div className="relative flex flex-col md:flex-row items-center gap-6">
                  <div className="relative w-32 h-32">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                      <motion.circle
                        cx="60" cy="60" r="52" fill="none"
                        stroke="#22C55E"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 52}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - data.overall / 100) }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                      <span className="text-3xl font-bold text-white">
                        <AnimatedCounter key={selectedMonth} end={data.overall} suffix="%" />
                      </span>
                      <span className="text-xs text-gray-500">الإنجاز</span>
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-right">
                    <h2 className="text-xl font-bold text-white mb-2">نسبة الإنجاز - {monthLabels[selectedMonth]}</h2>
                    <p className="text-gray-500 text-sm mb-4">
                      إجمالي التقدم في تطبيق متطلبات إدارة الأزمات والطوارئ
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                      {[
                        { label: "المستهدف", value: `${data.target}%`, color: "text-status-info" },
                        { label: "المحقق", value: `${data.overall}%`, color: "text-status-success" },
                        { label: "الفجوة", value: `${Math.max(0, data.target - data.overall)}%`, color: "text-status-warning" },
                      ].map((item) => (
                        <div key={item.label} className="glass px-4 py-2 text-center min-w-[100px]">
                          <p className={`text-lg font-bold ${item.color}`}>{item.value}</p>
                          <p className="text-xs text-gray-500">{item.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div key={`pie-${selectedMonth}`} variants={itemVariants} className="glass p-6">
                  <h3 className="card-title mb-4">توزيع الإنجاز - {monthLabels[selectedMonth]}</h3>
                  <div className="flex flex-col md:flex-row items-center gap-4">
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={data.pieData}
                          cx="50%" cy="50%"
                          innerRadius={55} outerRadius={80}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {data.pieData.map((entry, index) => (
                            <Cell key={index} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-2">
                      {data.pieData.map((entry) => (
                        <div key={entry.name} className="flex items-center gap-2 text-xs">
                          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                          <span className="text-gray-500">{entry.name}</span>
                          <span className="text-white font-bold">{entry.value}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="glass p-6">
                  <h3 className="card-title mb-4">التقدم الشهري (عام)</h3>
                  <ResponsiveContainer width="100%" height={280}>
                    <LineChart data={chartData} margin={{ top: 20, right: 10, left: -10, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="month" tick={{ fill: "#64748B", fontSize: 10 }} axisLine={{ stroke: "rgba(255,255,255,0.06)" }} tickLine={false} interval={0} angle={-30} textAnchor="end" height={50} />
                      <YAxis domain={[20, 70]} tick={{ fill: "#64748B", fontSize: 10 }} axisLine={false} tickLine={false} orientation="right" tickFormatter={(v) => `${v}%`} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend wrapperStyle={{ fontSize: "11px", color: "#64748B" }} iconType="circle" />
                      <Line type="monotone" dataKey="target" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4, fill: "#3B82F6", strokeWidth: 0 }} activeDot={{ r: 6, fill: "#3B82F6", strokeWidth: 2, stroke: "#fff" }} name="المستهدف" />
                      <Line type="monotone" dataKey="actual" stroke="#22C55E" strokeWidth={2} dot={{ r: 4, fill: "#22C55E", strokeWidth: 0 }} activeDot={{ r: 6, fill: "#22C55E", strokeWidth: 2, stroke: "#fff" }} name="الإنجاز الفعلي" />
                    </LineChart>
                  </ResponsiveContainer>
                </motion.div>
              </div>

              <motion.div key={`domains-${selectedMonth}`} variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.domains.map((domain, index) => (
                  <motion.div
                    key={domain.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.08 }}
                    whileHover={{ y: -2 }}
                    className="glass p-5 glass-hover"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="card-title">{domain.name}</h4>
                      <span className="text-xl">{domain.status}</span>
                    </div>
                    <ProgressBar value={domain.value} target={domain.target} color="bg-status-info" />
                    <p className="text-xs text-gray-500 mt-2">{domain.statusText}</p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div variants={itemVariants} className="glass p-6">
                <h3 className="card-title mb-4">حالة المؤشرات</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {[
                    { emoji: "🟢", label: "محقق بشكل متكامل", color: "text-status-success" },
                    { emoji: "🟡", label: "محقق بشكل متقدم", color: "text-status-info" },
                    { emoji: "🟠", label: "محقق بشكل جزئي", color: "text-status-warning" },
                    { emoji: "🔵", label: "مخطط له", color: "text-gray-400" },
                    { emoji: "🔴", label: "غير محقق", color: "text-status-danger" },
                  ].map((item) => (
                    <div key={item.label} className="glass p-3 text-center">
                      <span className="text-lg">{item.emoji}</span>
                      <p className="text-xs text-gray-500 mt-1">{item.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </>
          ) : (
            <motion.div
              key={`no-data-${selectedMonth}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass p-16 text-center"
            >
              <FiAlertCircle className="text-5xl text-gray-700 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-400 mb-2">لا توجد بيانات</h3>
              <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                لم يتم رفع بيانات <span className="text-gray-400 font-medium">{monthLabels[selectedMonth]}</span> بعد.
                يمكن إضافة البيانات لاحقاً من لوحة الإدارة.
              </p>
            </motion.div>
          )}
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-6 space-y-8">
          <h2 className="text-xl font-bold text-white">تحليلات متقدمة</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "المستهدف", value: hasData ? data.target : 0, suffix: "%", icon: FiTarget },
              { label: "المحقق", value: hasData ? data.overall : 0, suffix: "%", icon: FiCheckCircle },
              { label: "الفجوة", value: hasData ? Math.max(0, data.target - data.overall) : 0, suffix: "%", icon: FiTrendingUp },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="glass p-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.06] flex items-center justify-center mx-auto mb-3 text-gray-400">
                    <Icon className="text-xl" />
                  </div>
                  <p className="text-3xl font-bold text-white">
                    <AnimatedCounter end={item.value} suffix={item.suffix} />
                  </p>
                  <p className="text-sm text-gray-500 mt-2">{item.label}</p>
                </div>
              );
            })}
          </div>

          <div className="space-y-6">
            {(monthlyData["2026-05"]!.domains).map((domain) => (
              <div key={domain.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white font-medium">{domain.name}</span>
                  <span className="text-xs text-gray-500">{domain.status}</span>
                </div>
                <ProgressBar value={domain.value} color="bg-status-info" />
                <div className="grid grid-cols-3 gap-4 text-center text-xs text-gray-500 mt-2">
                  <div className="glass p-2">
                    <span className="text-status-info font-bold">{domain.target}</span>
                    <p className="text-gray-600">المستهدف</p>
                  </div>
                  <div className="glass p-2">
                    <span className="text-status-success font-bold">{domain.value}</span>
                    <p className="text-gray-600">المحقق</p>
                  </div>
                  <div className="glass p-2">
                    <span className="text-status-warning font-bold">+{Math.round(domain.value / 12)}</span>
                    <p className="text-gray-600">الشهري</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
