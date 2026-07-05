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
      color: "from-cyan-400 to-blue-500",
    },
    {
      label: `نسبة صمود (${samoodMonth})`,
      value: samoodOverall,
      suffix: "%",
      icon: FiShield,
      color: "from-emerald-400 to-green-500",
      ringValue: samoodOverall,
      ringColor: samoodOverall >= samoodTarget ? "#22c55e" : "#22d3ee",
    },
    {
      label: "التقارير المرفوعة",
      value: reportsCount,
      suffix: "",
      icon: FiFileText,
      color: "from-purple-400 to-pink-500",
      ringValue: municipalitiesCount > 0 ? Math.round((reportsCount / municipalitiesCount) * 100) : 0,
      ringColor: "#a855f7",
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
