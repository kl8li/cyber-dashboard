"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMapPin,
  FiMessageSquare,
  FiDroplet,
  FiAlertTriangle,
  FiTool,
  FiZap,
  FiCloudRain,
  FiFlag,
  FiCheckCircle,
  FiClock,
  FiTrendingUp,
} from "react-icons/fi";

const reportTypes = [
  { label: "إجمالي البلاغات", value: "247", icon: FiMessageSquare },
  { label: "تجمع مياه", value: "89", icon: FiDroplet },
  { label: "سقوط نخلة", value: "34", icon: FiAlertTriangle },
  { label: "حفريات", value: "42", icon: FiTool },
  { label: "أعطال إنارة", value: "51", icon: FiZap },
  { label: "بلاغات أمطار", value: "18", icon: FiCloudRain },
  { label: "بلاغات أخرى", value: "13", icon: FiFlag },
];

const reports = [
  { id: 1, type: "تجمع مياه", icon: FiDroplet, color: "text-status-info", time: "10:30 ص", status: "مفتوح", location: "حي الملك فهد" },
  { id: 2, type: "سقوط نخلة", icon: FiAlertTriangle, color: "text-status-success", time: "09:15 ص", status: "مغلق", location: "شارع الملك عبدالعزيز" },
  { id: 3, type: "حفريات", icon: FiTool, color: "text-status-warning", time: "08:45 ص", status: "مفتوح", location: "طريق الملك خالد" },
  { id: 4, type: "أعطال إنارة", icon: FiZap, color: "text-yellow-400", time: "أمس 11:20 م", status: "مغلق", location: "حي الخالدية" },
  { id: 5, type: "بلاغات أمطار", icon: FiCloudRain, color: "text-sky-400", time: "أمس 10:00 م", status: "مفتوح", location: "حي الروضة" },
  { id: 6, type: "بلاغات أخرى", icon: FiFlag, color: "text-purple-400", time: "أمس 08:30 م", status: "مغلق", location: "المنطقة الصناعية" },
];

const stats = [
  { label: "البلاغات المفتوحة", value: "89", icon: FiMessageSquare, color: "text-status-warning" },
  { label: "البلاغات المغلقة", value: "158", icon: FiCheckCircle, color: "text-status-success" },
  { label: "نسبة الإنجاز", value: "64%", icon: FiTrendingUp, color: "text-status-info" },
  { label: "متوسط الاستجابة", value: "14:32", icon: FiClock, color: "text-status-warning" },
];

const mapMarkers = [
  { x: "30%", y: "40%", type: "تجمع مياه", markerColor: "bg-status-info" },
  { x: "55%", y: "35%", type: "سقوط نخلة", markerColor: "bg-status-success" },
  { x: "70%", y: "60%", type: "حفريات", markerColor: "bg-status-warning" },
  { x: "45%", y: "70%", type: "أعطال إنارة", markerColor: "bg-yellow-400" },
  { x: "35%", y: "25%", type: "بلاغات أمطار", markerColor: "bg-sky-400" },
  { x: "65%", y: "45%", type: "بلاغات أخرى", markerColor: "bg-purple-400" },
];

export default function BalaghatPage() {
  const [selectedMarker, setSelectedMarker] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-[#8E0E00]/10 flex items-center justify-center">
            <FiMapPin className="text-[#8E0E00] text-lg" />
          </div>
          <div>
            <h1 className="dashboard-title">البلاغات والخريطة</h1>
            <p className="text-sm text-gray-500">نظام رصد وتتبع البلاغات - محافظة حفر الباطن</p>
          </div>
        </div>
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3"
      >
        {reportTypes.map((report, index) => {
          const Icon = report.icon;
          return (
            <motion.div
              key={report.label}
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              transition={{ delay: index * 0.05 }}
              className="glass p-3 text-center"
            >
              <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center mx-auto mb-2 text-gray-400">
                <Icon className="text-sm" />
              </div>
              <p className="text-lg font-bold text-white">{report.value}</p>
              <p className="text-[10px] text-gray-500 truncate">{report.label}</p>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass p-4 md:p-6">
          <h2 className="section-title">خريطة البلاغات</h2>
          <div className="relative w-full aspect-[4/3] rounded-xl bg-[#0B0B0F] border border-white/[0.06] overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMCAwaDQwdjQwSDB6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAgMjBoNDBMMjAgMHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMikiLz48L3N2Zz4=')] opacity-20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <FiMapPin className="text-4xl text-gray-700 mx-auto mb-2" />
                <p className="text-sm text-gray-600">خريطة حفر الباطن</p>
                <p className="text-xs text-gray-700">سيتم رفع الخريطة لاحقاً</p>
              </div>
            </div>
            {mapMarkers.map((marker, i) => (
              <button
                key={i}
                onClick={() => setSelectedMarker(selectedMarker === i ? null : i)}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 group ${marker.markerColor}`}
                style={{ left: marker.x, top: marker.y }}
              >
                <span className="block w-4 h-4 rounded-full opacity-80 group-hover:opacity-100 shadow-lg shadow-current/50 animate-pulse-glow" />
                <span className="absolute inset-0 w-4 h-4 rounded-full animate-ping opacity-30" />
                {selectedMarker === i && (
                  <div className="absolute bottom-full right-0 mb-2 min-w-[120px] glass p-2 text-xs">
                    <p className="text-white font-medium">{marker.type}</p>
                    <p className="text-gray-500">حفر الباطن</p>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass p-5">
            <h3 className="card-title mb-4">الإحصائيات</h3>
            <div className="space-y-3">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                    <div className="flex items-center gap-2">
                      <Icon className={`text-sm ${stat.color}`} />
                      <span className="text-xs text-gray-500">{stat.label}</span>
                    </div>
                    <span className="text-sm font-bold text-white">{stat.value}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass p-5">
            <h3 className="card-title mb-4">آخر البلاغات</h3>
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {reports.map((report) => {
                const Icon = report.icon;
                return (
                  <div key={report.id} className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/[0.03]">
                    <Icon className={`text-lg ${report.color} mt-0.5`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white font-medium">{report.type}</p>
                      <p className="text-xs text-gray-500">{report.location}</p>
                      <p className="text-[10px] text-gray-600">{report.time}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      report.status === "مفتوح" ? "bg-status-warning/10 text-status-warning" : "bg-status-success/10 text-status-success"
                    }`}>
                      {report.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
