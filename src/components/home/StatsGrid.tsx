"use client";

import { FiUsers, FiShield, FiFileText } from "react-icons/fi";
import StatsCard from "./StatsCard";

interface StatsGridProps {
  usersCount: number;
  samoodOverall: number;
  samoodTarget: number;
  samoodMonth: string;
  reportsCount: number;
  municipalitiesCount: number;
}

export default function StatsGrid({
  usersCount,
  samoodOverall,
  samoodTarget,
  samoodMonth,
  reportsCount,
  municipalitiesCount,
}: StatsGridProps) {
  const stats = [
    {
      label: "إجمالي المستخدمين",
      value: usersCount,
      suffix: "",
      icon: FiUsers,
      color: "bg-status-info/10 text-status-info",
    },
    {
      label: `نسبة صمود (${samoodMonth})`,
      value: samoodOverall,
      suffix: "%",
      icon: FiShield,
      color: "bg-status-success/10 text-status-success",
      ringValue: samoodOverall,
      ringColor: samoodOverall >= samoodTarget ? "#22C55E" : "#3B82F6",
    },
    {
      label: "التقارير المرفوعة",
      value: reportsCount,
      suffix: "",
      icon: FiFileText,
      color: "bg-[#8E0E00]/10 text-[#8E0E00]",
      ringValue: municipalitiesCount > 0 ? Math.round((reportsCount / municipalitiesCount) * 100) : 0,
      ringColor: "#8E0E00",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {stats.map((stat, i) => (
        <StatsCard key={stat.label} {...stat} index={i + 1} />
      ))}
    </div>
  );
}
