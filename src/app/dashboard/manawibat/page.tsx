"use client";

import { useRef, useState, useMemo, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiSunrise, FiSunset, FiMoon, FiCheckCircle } from "react-icons/fi";
import TimeCard from "@/components/ui/TimeCard";

const allEmployees = [
  { name: "خالد العنزي", role: "ضابط اتصال" },
  { name: "فيصل المطيري", role: "ضابط اتصال" },
  { name: "يوسف الحديدي", role: "ضابط اتصال" },
  { name: "علي البعيجي", role: "ضابط اتصال" },
  { name: "ناصر الحربي", role: "ضابط اتصال" },
  { name: "فايزة الرشيدي", role: "مشرف ضابط اتصال" },
  { name: "عبد العزيز الشمري", role: "مشرف ضابط اتصال" },
  { name: "عبد السلام الرشيدي", role: "مشرف ضابط اتصال" },
  { name: "عبد المجيد العنزي", role: "مشرف ضابط اتصال" },
  { name: "نواف العنزي", role: "مشرف ضابط اتصال" },
];

const shiftConfig = [
  { id: "morning", name: "الشفت الصباحي", icon: FiSunrise, time: "06:00 - 14:00", gradient: "from-amber-400 to-orange-500", border: "border-amber-500/20" },
  { id: "evening", name: "الشفت المسائي", icon: FiSunset, time: "14:00 - 22:00", gradient: "from-rose-400 to-purple-500", border: "border-rose-500/20" },
  { id: "night", name: "الشفت الليلي", icon: FiMoon, time: "22:00 - 06:00", gradient: "from-indigo-400 to-blue-600", border: "border-indigo-500/20" },
];

function generateDateRange(start: Date, end: Date): Date[] {
  const dates: Date[] = [];
  const cur = new Date(start);
  while (cur <= end) {
    dates.push(new Date(cur));
    cur.setDate(cur.getDate() + 1);
  }
  return dates;
}

const allDates = generateDateRange(new Date(2026, 5, 1), new Date(2026, 11, 31));

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(d: Date) {
  return `${dayNames[d.getDay()]} ${d.getDate()} ${monthNames[d.getMonth()]}`;
}

function formatDateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const defaultShiftEmployees: Record<string, { name: string; role: string }[]> = {
  morning: [
    { name: "خالد العنزي", role: "ضابط اتصال" },
    { name: "فايزة الرشيدي", role: "مشرف ضابط اتصال" },
  ],
  evening: [
    { name: "فيصل المطيري", role: "ضابط اتصال" },
    { name: "عبد العزيز الشمري", role: "مشرف ضابط اتصال" },
  ],
  night: [
    { name: "يوسف الحديدي", role: "ضابط اتصال" },
    { name: "عبد السلام الرشيدي", role: "مشرف ضابط اتصال" },
  ],
};

type ShiftData = Record<string, { name: string; role: string }[]>;

export default function ManawibatPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 5, 1));
  const [shiftData, setShiftData] = useState<Record<string, ShiftData>>({});
  const [editingShift, setEditingShift] = useState<string | null>(null);
  const [editOfficer, setEditOfficer] = useState("");
  const [editSupervisor, setEditSupervisor] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const scrollStartX = useRef(0);
  const touchStartX = useRef(0);

  const today = useMemo(() => {
    const now = new Date();
    const june1 = new Date(2026, 5, 1);
    const dec31 = new Date(2026, 11, 31);
    if (now >= june1 && now <= dec31) {
      return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    }
    return new Date(2026, 5, 1);
  }, []);

  const selectedKey = useMemo(() => formatDateKey(selectedDate), [selectedDate]);

  const scrollByDays = useCallback((direction: number) => {
    const currentIndex = allDates.findIndex((d) => formatDateKey(d) === formatDateKey(selectedDate));
    const nextIndex = Math.max(0, Math.min(allDates.length - 1, currentIndex + direction));
    setSelectedDate(allDates[nextIndex]);
    const el = scrollRef.current;
    if (el) {
      const child = el.children[nextIndex] as HTMLElement;
      if (child) child.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [selectedDate]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
    scrollStartX.current = scrollRef.current?.scrollLeft || 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    const dx = e.clientX - dragStartX.current;
    scrollRef.current.scrollLeft = scrollStartX.current - dx;
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) {
      scrollByDays(dx > 0 ? -1 : 1);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        el.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    };
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  const getDayShifts = (dateKey: string) => {
    if (shiftData[dateKey]) return shiftData[dateKey];
    return defaultShiftEmployees;
  };

  const currentShifts = getDayShifts(selectedKey);

  const startEditing = (shiftId: string) => {
    const emps = currentShifts[shiftId] || [];
    setEditingShift(shiftId);
    setEditOfficer(emps[0]?.name || "");
    setEditSupervisor(emps[1]?.name || "");
  };

  const saveEditing = (shiftId: string) => {
    const employees: { name: string; role: string }[] = [];
    if (editOfficer !== "لا يوجد") {
      const officer = allEmployees.find((e) => e.name === editOfficer);
      if (officer) employees.push(officer);
    }
    if (editSupervisor !== "لا يوجد") {
      const supervisor = allEmployees.find((e) => e.name === editSupervisor);
      if (supervisor) employees.push(supervisor);
    }
    setShiftData((prev) => ({
      ...prev,
      [selectedKey]: { ...prev[selectedKey], [shiftId]: employees },
    }));
    setEditingShift(null);
  };

  const usedNamesExcept = (shiftId: string) =>
    Object.values(currentShifts).flatMap((emps) => emps?.map((e) => e.name) ?? []).filter((n) => n && !(currentShifts[shiftId] ?? []).some((e) => e.name === n));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-[#8E0E00]/10 flex items-center justify-center">
            <FiSunrise className="text-[#8E0E00] text-lg" />
          </div>
          <div>
            <h1 className="dashboard-title">جدول المناوبات</h1>
            <p className="text-sm text-gray-500">إدارة المناوبات اليومية - مركز إدارة الأزمات والطوارئ</p>
          </div>
        </div>
      </motion.div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => scrollByDays(-1)}
          className="shrink-0 w-9 h-9 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white transition-all"
        >
          <FiChevronRight className="text-lg" />
        </button>

        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex-1 flex gap-2 overflow-x-auto scroll-smooth py-2 cursor-grab active:cursor-grabbing no-scrollbar"
          style={{ scrollBehavior: isDragging ? "auto" : "smooth" }}
        >
          {allDates.map((d) => {
            const key = formatDateKey(d);
            const isActive = key === formatDateKey(selectedDate);
            const isToday = key === formatDateKey(today);
            return (
              <button
                key={key}
                onClick={() => setSelectedDate(d)}
                className={`shrink-0 px-4 py-2.5 rounded-xl text-right transition-all duration-200 ${
                  isActive
                    ? "bg-white/[0.06] border border-white/[0.14]"
                    : "glass border border-white/[0.06] hover:border-white/[0.12]"
                }`}
              >
                <div className={`text-xs font-bold ${isActive ? "text-white" : isToday ? "text-status-success" : "text-gray-500"}`}>
                  {dayNames[d.getDay()]}
                </div>
                <div className={`text-sm font-bold ${isActive ? "text-white" : "text-white/80"}`}>
                  {d.getDate()} {monthNames[d.getMonth()]}
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => scrollByDays(1)}
          className="shrink-0 w-9 h-9 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white transition-all"
        >
          <FiChevronLeft className="text-lg" />
        </button>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
        <span className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 text-sm text-white font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-status-info animate-pulse-glow" />
          {formatDate(selectedDate)}
        </span>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {shiftConfig.map((shift, index) => {
          const Icon = shift.icon;
          const employees = currentShifts[shift.id] || [];
          return (
            <TimeCard key={shift.id} period={shift.id as "morning" | "evening" | "night"} fixed className="w-full">
              <div className="flex flex-col h-full">
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-white/[0.08] flex items-center justify-center">
                        <Icon className="text-white text-2xl" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg">{shift.name}</h3>
                        <p className="text-white/70 text-sm">{shift.time}</p>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ rotate: 90 }}
                      onClick={() => startEditing(shift.id)}
                      className="w-8 h-8 rounded-lg bg-white/[0.1] flex items-center justify-center text-white hover:bg-white/[0.15] transition-all"
                    >
                      <FiChevronLeft className="text-sm rotate-180" />
                    </motion.button>
                  </div>
                </div>

                <div className="flex-1 p-4 space-y-3">
                  {editingShift === shift.id ? (
                    <div className="space-y-3">
                      <div>
                        <label className="form-label text-gray-300">ضابط اتصال</label>
                        <select
                          value={editOfficer}
                          onChange={(e) => setEditOfficer(e.target.value)}
                          className="form-input"
                        >
                          <option value="لا يوجد">لا يوجد</option>
                          {allEmployees
                            .filter((e) => e.role === "ضابط اتصال" && (!usedNamesExcept(shift.id).includes(e.name) || e.name === editOfficer))
                            .map((e) => (
                              <option key={e.name} value={e.name}>{e.name}</option>
                            ))}
                        </select>
                      </div>
                      <div>
                        <label className="form-label text-gray-300">مشرف ضابط اتصال</label>
                        <select
                          value={editSupervisor}
                          onChange={(e) => setEditSupervisor(e.target.value)}
                          className="form-input"
                        >
                          <option value="لا يوجد">لا يوجد</option>
                          {allEmployees
                            .filter((e) => e.role === "مشرف ضابط اتصال" && (!usedNamesExcept(shift.id).includes(e.name) || e.name === editSupervisor))
                            .map((e) => (
                              <option key={e.name} value={e.name}>{e.name}</option>
                            ))}
                        </select>
                      </div>
                      <div className="flex gap-2 pt-1">
                        <button onClick={() => saveEditing(shift.id)} className="btn-primary flex-1 text-xs">
                          حفظ
                        </button>
                        <button onClick={() => setEditingShift(null)} className="btn-secondary flex-1 text-xs">
                          إلغاء
                        </button>
                      </div>
                    </div>
                  ) : employees.length > 0 ? (
                    employees.map((emp, i) => (
                      <motion.div
                        key={emp.name}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.15 + i * 0.08 }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] transition-all"
                      >
                        <div className="w-10 h-10 rounded-full bg-white/[0.1] flex items-center justify-center text-white font-bold text-sm">
                          {emp.name[0]}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-white">{emp.name}</p>
                          <p className="text-xs text-gray-400">{emp.role}</p>
                        </div>
                        <FiCheckCircle className="text-gray-500 text-lg" />
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-center py-6">
                      <p className="text-sm text-gray-600">لا يوجد موظفين</p>
                    </div>
                  )}
                </div>
              </div>
            </TimeCard>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass overflow-hidden"
      >
        <div className="p-5 border-b border-white/[0.06]">
          <h3 className="card-title">تفاصيل أوقات الشفتات</h3>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>الشفت</th>
                <th>وقت البداية</th>
                <th>وقت النهاية</th>
                <th>المدة</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "الشفت الصباحي", icon: FiSunrise, start: "8:00 صباحاً", end: "4:00 مساءً", duration: "8 ساعات" },
                { name: "الشفت المسائي", icon: FiSunset, start: "4:00 مساءً", end: "12:00 منتصف الليل", duration: "8 ساعات" },
                { name: "الشفت الليلي", icon: FiMoon, start: "12:00 منتصف الليل", end: "8:00 صباحاً", duration: "8 ساعات" },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <tr key={row.name}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center">
                          <Icon className="text-gray-400 text-sm" />
                        </div>
                        <span className="table-text">{row.name}</span>
                      </div>
                    </td>
                    <td className="text-sm text-gray-500">{row.start}</td>
                    <td className="text-sm text-gray-500">{row.end}</td>
                    <td>
                      <span className="badge badge-info">{row.duration}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="glass p-6 text-center"
      >
        <p className="text-sm text-gray-500">
          يمكن تعديل المناوبات بالضغط على أيقونة التعديل لكل شفت
        </p>
      </motion.div>
    </div>
  );
}
