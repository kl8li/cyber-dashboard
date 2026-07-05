import { createClient } from "@/lib/supabase/client";
import { municipalities } from "./municipalities";

export interface DashboardStats {
  usersCount: number;
  samoodOverall: number;
  samoodTarget: number;
  samoodMonth: string;
  reportsCount: number;
  municipalitiesCount: number;
}

let cachedStats: DashboardStats | null = null;

export async function fetchDashboardStats(): Promise<DashboardStats> {
  if (cachedStats) return cachedStats;

  const supabase = createClient();

  const { count: usersCount } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true });

  const { count: reportsCount } = await supabase
    .from("reports")
    .select("*", { count: "exact", head: true });

  const { data: latestMetrics } = await supabase
    .from("samood_metrics")
    .select("*")
    .order("month_key", { ascending: false })
    .limit(1);

  const latest = latestMetrics?.[0];

  const monthNames: Record<string, string> = {
    "01": "يناير", "02": "فبراير", "03": "مارس", "04": "أبريل",
    "05": "مايو", "06": "يونيو", "07": "يوليو", "08": "أغسطس",
    "09": "سبتمبر", "10": "أكتوبر", "11": "نوفمبر", "12": "ديسمبر",
  };

  let samoodMonth = "";
  if (latest?.month_key) {
    const [, mm] = latest.month_key.split("-");
    samoodMonth = `${monthNames[mm] || mm} 2026`;
  }

  const stats: DashboardStats = {
    usersCount: usersCount ?? 1,
    samoodOverall: latest?.overall_percent ?? 0,
    samoodTarget: latest?.target_percent ?? 0,
    samoodMonth: samoodMonth || "—",
    reportsCount: reportsCount ?? 0,
    municipalitiesCount: municipalities.length,
  };

  cachedStats = stats;
  return stats;
}

export function invalidateStatsCache() {
  cachedStats = null;
}
