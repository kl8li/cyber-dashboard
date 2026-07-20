"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiUsers, FiPhone, FiMapPin, FiChevronLeft, FiGrid, FiSearch } from "react-icons/fi";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { municipalities as staticData } from "@/data/municipalities";
import Loading from "@/components/ui/Loading";

export default function MunicipalitiesPage() {
  const [search, setSearch] = useState("");
  const [municipalities, setMunicipalities] = useState(staticData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient();
      const { data } = await supabase.from("municipalities").select("*").order("name");
      if (data && data.length > 0) {
        setMunicipalities(
          data.map((m: any) => ({
            id: m.id,
            name: m.name,
            mayor: { name: m.mayor_name || "", phone: m.mayor_phone || "" },
            deputy1: { name: m.deputy1_name || "", phone: m.deputy1_phone || "" },
            deputy2: { name: m.deputy2_name || "", phone: m.deputy2_phone || "" },
          }))
        );
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  const filtered = municipalities.filter((m) => m.name.includes(search) || m.mayor.name.includes(search));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-status-success/10 flex items-center justify-center">
            <FiGrid className="text-status-success text-lg" />
          </div>
          <div>
            <h1 className="dashboard-title">متابعة البلديات</h1>
            <p className="text-sm text-gray-500">إدارة ومتابعة بلديات مركز إدارة الأزمات والطوارئ</p>
          </div>
        </div>
      </motion.div>

      <div className="relative max-w-md">
        <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="بحث عن بلدية..."
          className="form-input pr-12"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loading /></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
          {filtered.map((municipality, i) => (
            <Link key={municipality.id} href={`/dashboard/municipalities/${municipality.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group glass hover:bg-white/[0.06] transition-all duration-300 cursor-pointer h-full overflow-hidden"
              >
                <div className="h-1 bg-status-success/30" />
                <div className="p-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.06] flex items-center justify-center shrink-0 text-gray-400">
                      <FiGrid className="text-xl" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-bold text-base truncate">{municipality.name}</h3>
                      <p className="text-xs text-gray-500">تابعة للمركز</p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0 text-gray-400">
                        <FiUsers className="text-sm" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-gray-500">رئيس البلدية</p>
                        <p className="text-white font-medium truncate">{municipality.mayor.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0 text-gray-400">
                        <FiPhone className="text-sm" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-gray-500">رقم الجوال</p>
                        <p dir="ltr" className="text-white font-medium">{municipality.mayor.phone}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/[0.04]">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <FiMapPin className="text-gray-400" />
                      <span>حفر الباطن</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>عرض التفاصيل</span>
                      <FiChevronLeft className="text-sm" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="text-center py-20">
          <FiGrid className="text-4xl text-gray-700 mx-auto mb-3" />
          <p className="text-gray-500">لا توجد نتائج للبحث</p>
        </div>
      )}
    </div>
  );
}
