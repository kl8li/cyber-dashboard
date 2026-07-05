"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiUsers, FiPhone, FiMapPin, FiChevronLeft, FiGrid, FiSearch } from "react-icons/fi";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { municipalities as staticData } from "@/data/municipalities";
import Loading from "@/components/ui/Loading";

const cardGradients = [
  "from-emerald-400 to-teal-500",
  "from-cyan-400 to-blue-500",
  "from-violet-400 to-purple-500",
  "from-amber-400 to-orange-500",
  "from-rose-400 to-pink-500",
  "from-sky-400 to-indigo-500",
  "from-lime-400 to-green-500",
];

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
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
            <FiGrid className="text-white text-lg" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">متابعة البلديات</h1>
            <p className="text-sm text-gray-400">إدارة ومتابعة بلديات مركز إدارة الأزمات والطوارئ</p>
          </div>
        </div>
      </motion.div>

      <div className="relative max-w-md">
        <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="بحث عن بلدية..."
          className="w-full bg-white/15 border border-white/20 rounded-xl px-4 pr-12 py-3 text-white placeholder:text-gray-500 focus:border-emerald-400/30 outline-none transition-all"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loading />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
          {filtered.map((municipality, i) => (
            <Link key={municipality.id} href={`/dashboard/municipalities/${municipality.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="group relative glass rounded-2xl overflow-hidden hover:border-emerald-400/30 transition-all duration-300 cursor-pointer h-full"
              >
                <div className={`h-2 bg-gradient-to-r ${cardGradients[i % cardGradients.length]}`} />

                <div className="p-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cardGradients[i % cardGradients.length]} flex items-center justify-center shadow-lg`}>
                      <FiGrid className="text-white text-xl" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-bold text-base truncate">{municipality.name}</h3>
                      <p className="text-xs text-emerald-400/80">تابعة للمركز</p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 rounded-lg bg-cyan-400/10 flex items-center justify-center shrink-0">
                        <FiUsers className="text-cyan-400 text-sm" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-gray-400">رئيس البلدية</p>
                        <p className="text-white font-medium truncate">{municipality.mayor.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 rounded-lg bg-emerald-400/10 flex items-center justify-center shrink-0">
                        <FiPhone className="text-emerald-400 text-sm" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-gray-400">رقم الجوال</p>
                        <p dir="ltr" className="text-white font-medium">{municipality.mayor.phone}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <FiMapPin className="text-emerald-400" />
                      <span>حفر الباطن</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity">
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
          <FiGrid className="text-4xl text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400">لا توجد نتائج للبحث</p>
        </div>
      )}
    </div>
  );
}
