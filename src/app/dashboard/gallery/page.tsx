"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiChevronLeft, FiChevronRight, FiImage } from "react-icons/fi";

const categories = [
  { id: "all", label: "الكل" },
  { id: "center", label: "المركز" },
  { id: "exercises", label: "التمارين" },
  { id: "events", label: "الفعاليات" },
  { id: "infrastructure", label: "البنية التحتية" },
];

const galleryItems = [
  // --- التمارين (Exercises) ---
  { id: 1, src: "/images/gallery/IMG_4105.JPG", title: "تمرين ميداني", category: "exercises", size: "large" },
  { id: 2, src: "/images/gallery/IMG_4164.JPG", title: "تمرين ميداني", category: "exercises", size: "medium" },
  { id: 3, src: "/images/gallery/IMG_4177.JPG", title: "تمرين ميداني", category: "exercises", size: "small" },
  { id: 4, src: "/images/gallery/IMG_4203.JPG", title: "تمرين ميداني", category: "exercises", size: "medium" },
  { id: 5, src: "/images/gallery/IMG_4206.JPG", title: "تمرين ميداني", category: "exercises", size: "small" },
  { id: 6, src: "/images/gallery/IMG_4251.JPG", title: "تمرين ميداني", category: "exercises", size: "wide" },
  { id: 7, src: "/images/gallery/IMG_4262.JPG", title: "تمرين ميداني", category: "exercises", size: "medium" },
  { id: 8, src: "/images/gallery/IMG_4363.JPG", title: "تمرين ميداني", category: "exercises", size: "small" },
  { id: 9, src: "/images/gallery/MMJ08592.JPG", title: "تمرين ميداني", category: "exercises", size: "wide" },
  { id: 10, src: "/images/gallery/الدفاع المدني يباشر علميات انقاذ المحتجزين.JPG", title: "الدفاع المدني يباشر عمليات إنقاذ المحتجزين", category: "exercises", size: "large" },
  { id: 11, src: "/images/gallery/عمليات فك الاحتجاز.JPG", title: "عمليات فك الاحتجاز", category: "exercises", size: "medium" },
  { id: 12, src: "/images/gallery/فك الاحتجاز.JPG", title: "فك الاحتجاز", category: "exercises", size: "small" },
  { id: 13, src: "/images/gallery/مرحلة التعافي.JPG", title: "مرحلة التعافي", category: "exercises", size: "wide" },
  // --- المركز (Center) ---
  { id: 14, src: "/images/gallery/اجتماع فرص التحسين والتقييم.JPG", title: "اجتماع فرص التحسين والتقييم", category: "center", size: "medium" },
  { id: 15, src: "/images/gallery/اجتماع فرص التحسين.JPG", title: "اجتماع فرص التحسين", category: "center", size: "small" },
  { id: 16, src: "/images/gallery/صورة اجتماع تنفيذ الفرضية.png", title: "اجتماع تنفيذ الفرضية", category: "center", size: "large" },
  { id: 17, src: "/images/gallery/مكتبية.png", title: "مكتبية", category: "center", size: "small" },
  { id: 18, src: "/images/gallery/مكتبية2.png", title: "مكتبية", category: "center", size: "small" },
  // --- البنية التحتية (Infrastructure) ---
  { id: 19, src: "/images/gallery/المعدات والكوادر.png", title: "المعدات والكوادر", category: "infrastructure", size: "large" },
  { id: 20, src: "/images/gallery/تنظيف شبكة مياه الامطار.png", title: "تنظيف شبكة مياه الأمطار", category: "infrastructure", size: "medium" },
  { id: 21, src: "/images/gallery/تنظيف قناة التصريف.png", title: "تنظيف قناة التصريف", category: "infrastructure", size: "small" },
  { id: 22, src: "/images/gallery/رفع العوالق الترابية.jpeg", title: "رفع العوالق الترابية", category: "infrastructure", size: "small" },
  { id: 23, src: "/images/gallery/رفع العوالق.png", title: "رفع العوالق", category: "infrastructure", size: "medium" },
  { id: 24, src: "/images/gallery/سحب المياه من القناة.png", title: "سحب المياه من القناة", category: "infrastructure", size: "wide" },
  { id: 25, src: "/images/gallery/سحب المياه.png", title: "سحب المياه", category: "infrastructure", size: "small" },
  { id: 26, src: "/images/gallery/شيول الرفع.png", title: "شيول الرفع", category: "infrastructure", size: "tall" },
  { id: 27, src: "/images/gallery/قلاب - شيول.png", title: "قلاب - شيول", category: "infrastructure", size: "medium" },
  // --- الفعاليات (Events) ---
  { id: 28, src: "/images/gallery/الكوادر البشرية 1.JPG", title: "الكوادر البشرية", category: "events", size: "medium" },
  { id: 29, src: "/images/gallery/الكوادر البشرية.JPG", title: "الكوادر البشرية", category: "events", size: "small" },
  { id: 30, src: "/images/gallery/منطقة اسناد.JPG", title: "منطقة إسناد", category: "events", size: "wide" },
];

const sizeClasses: Record<string, string> = {
  small: "col-span-1 row-span-1",
  medium: "col-span-1 row-span-2",
  large: "col-span-2 row-span-2",
  tall: "col-span-1 row-span-3",
  wide: "col-span-2 row-span-1",
};

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = galleryItems.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filtered.length);
    }
  };

  const goPrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center">
            <FiImage className="text-white text-lg" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">معرض الصور</h1>
            <p className="text-sm text-gray-400">صور المركز والتمارين والفعاليات - محافظة حفر الباطن</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeCategory === cat.id
                ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/20"
                : "glass text-gray-400 hover:text-white"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[130px] md:auto-rows-[160px]">
        {filtered.map((item, index) => {
          const size = sizeClasses[item.size] || sizeClasses.small;
          return (
            <motion.button
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={() => openLightbox(index)}
              className={`${size} glass rounded-2xl overflow-hidden group relative`}
            >
              <img
                src={item.src}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 z-10">
                <p className="text-white text-sm font-medium">{item.title}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
            >
              <FiX />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
            >
              <FiChevronRight />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
            >
              <FiChevronLeft />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl w-full max-h-[85vh] rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-full flex flex-col">
                <img
                  src={filtered[lightboxIndex].src}
                  alt={filtered[lightboxIndex].title}
                  className="w-full max-h-[75vh] object-contain rounded-2xl"
                />
                <div className="text-center py-3">
                  <p className="text-lg font-bold text-white">{filtered[lightboxIndex].title}</p>
                  <p className="text-sm text-gray-400 mt-1">
                    {lightboxIndex + 1} / {filtered.length}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
