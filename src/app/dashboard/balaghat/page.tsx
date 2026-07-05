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
  { label: "إجمالي البلاغات", value: "247", icon: FiMessageSquare, color: "from-cyan-400 to-blue-500" },
  { label: "تجمع مياه", value: "89", icon: FiDroplet, color: "from-blue-400 to-indigo-500" },
  { label: "سقوط نخلة", value: "34", icon: FiAlertTriangle, color: "from-emerald-400 to-green-500" },
  { label: "حفريات", value: "42", icon: FiTool, color: "from-amber-400 to-orange-500" },
  { label: "أعطال إنارة", value: "51", icon: FiZap, color: "from-yellow-400 to-amber-500" },
  { label: "بلاغات أمطار", value: "18", icon: FiCloudRain, color: "from-sky-400 to-cyan-500" },
  { label: "بلاغات أخرى", value: "13", icon: FiFlag, color: "from-purple-400 to-pink-500" },
];

const reports = [
  { id: 1, type: "تجمع مياه", icon: FiDroplet, color: "text-blue-400", time: "10:30 ص", status: "مفتوح", location: "حي الملك فهد" },
  { id: 2, type: "سقوط نخلة", icon: FiAlertTriangle, color: "text-emerald-400", time: "09:15 ص", status: "مغلق", location: "شارع الملك عبدالعزيز" },
  { id: 3, type: "حفريات", icon: FiTool, color: "text-amber-400", time: "08:45 ص", status: "مفتوح", location: "طريق الملك خالد" },
  { id: 4, type: "أعطال إنارة", icon: FiZap, color: "text-yellow-400", time: "أمس 11:20 م", status: "مغلق", location: "حي الخالدية" },
  { id: 5, type: "بلاغات أمطار", icon: FiCloudRain, color: "text-sky-400", time: "أمس 10:00 م", status: "مفتوح", location: "حي الروضة" },
  { id: 6, type: "بلاغات أخرى", icon: FiFlag, color: "text-purple-400", time: "أمس 08:30 م", status: "مغلق", location: "المنطقة الصناعية" },
];

const stats = [
  { label: "البلاغات المفتوحة", value: "89", icon: FiMessageSquare, color: "text-amber-400" },
  { label: "البلاغات المغلقة", value: "158", icon: FiCheckCircle, color: "text-green-400" },
  { label: "نسبة الإنجاز", value: "64%", icon: FiTrendingUp, color: "text-cyan-400" },
  { label: "متوسط الاستجابة", value: "14:32", icon: FiClock, color: "text-purple-400" },
];

const mapMarkers = [
  { x: "30%", y: "40%", type: "تجمع مياه", markerColor: "bg-blue-400" },
  { x: "55%", y: "35%", type: "سقوط نخلة", markerColor: "bg-emerald-400" },
  { x: "70%", y: "60%", type: "حفريات", markerColor: "bg-amber-400" },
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
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
            <FiMapPin className="text-white text-lg" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">البلاغات والخريطة</h1>
            <p className="text-sm text-gray-400">نظام رصد وتتبع البلاغات - محافظة حفر الباطن</p>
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
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-xl p-3 text-center"
            >
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${report.color} flex items-center justify-center mx-auto mb-2`}>
                <Icon className="text-white text-sm" />
              </div>
              <p className="text-lg font-bold text-white">{report.value}</p>
              <p className="text-[10px] text-gray-400 truncate">{report.label}</p>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-2xl p-4 md:p-6">
          <h2 className="text-lg font-bold text-white mb-4">خريطة البلاغات</h2>
          <div className="relative w-full aspect-[4/3] rounded-xl bg-gradient-to-br from-[#0f1f3a] to-[#0a1628] overflow-hidden border border-white/5">
            <div className="absolute inset-0 cyber-grid opacity-30" />
            <div className="absolute top-[30%] left-[25%] w-[150px] h-[150px] bg-red-500/10 rounded-full blur-[40px]" />
            <div className="absolute top-[50%] left-[50%] w-[120px] h-[120px] bg-blue-500/10 rounded-full blur-[30px]" />
            <div className="absolute top-[60%] left-[35%] w-[100px] h-[100px] bg-amber-500/10 rounded-full blur-[25px]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <FiMapPin className="text-4xl text-gray-600 mx-auto mb-2" />
                <p className="text-sm text-gray-500">خريطة حفر الباطن</p>
                <p className="text-xs text-gray-600">سيتم رفع الخريطة لاحقاً</p>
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
                  <div className="absolute bottom-full right-0 mb-2 min-w-[120px] glass rounded-xl p-2 border border-white/10 text-xs">
                    <p className="text-white font-medium">{marker.type}</p>
                    <p className="text-gray-400">حفر الباطن</p>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-bold text-white mb-4">الإحصائيات</h3>
            <div className="space-y-3">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                    <div className="flex items-center gap-2">
                      <Icon className={`text-sm ${stat.color}`} />
                      <span className="text-xs text-gray-400">{stat.label}</span>
                    </div>
                    <span className="text-sm font-bold text-white">{stat.value}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-bold text-white mb-4">آخر البلاغات</h3>
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {reports.map((report) => {
                const Icon = report.icon;
                return (
                  <div key={report.id} className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5">
                    <Icon className={`text-lg ${report.color} mt-0.5`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white font-medium">{report.type}</p>
                      <p className="text-xs text-gray-500">{report.location}</p>
                      <p className="text-[10px] text-gray-600">{report.time}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      report.status === "مفتوح" ? "bg-amber-500/10 text-amber-400" : "bg-green-500/10 text-green-400"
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
