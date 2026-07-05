"use client";

import { motion } from "framer-motion";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizes = {
  sm: { star: "w-6 h-6", text: "text-sm" },
  md: { star: "w-9 h-9", text: "text-base" },
  lg: { star: "w-14 h-14", text: "text-lg" },
  xl: { star: "w-20 h-20", text: "text-xl" },
};

const crackSizes = {
  sm: { crack1: "w-[30%]", crack2: "w-[36%]", crack3: "w-[42%]", crack4: "w-[48%]", crack5: "w-[54%]" },
  md: { crack1: "w-[30%]", crack2: "w-[36%]", crack3: "w-[42%]", crack4: "w-[48%]", crack5: "w-[54%]" },
  lg: { crack1: "w-[30%]", crack2: "w-[36%]", crack3: "w-[42%]", crack4: "w-[48%]", crack5: "w-[54%]" },
  xl: { crack1: "w-[30%]", crack2: "w-[36%]", crack3: "w-[42%]", crack4: "w-[48%]", crack5: "w-[54%]" },
};

export default function Logo({ className = "", showText = false, size = "md" }: LogoProps) {
  const s = crackSizes[size];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`flex items-center gap-3 ${className}`}
    >
      <div className={`star-logo ${sizes[size].star}`}>
        <div className={`crack ${s.crack5} crack5`} />
        <div className={`crack ${s.crack4} crack4`} />
        <div className={`crack ${s.crack3} crack3`} />
        <div className={`crack ${s.crack2} crack2`} />
        <div className={`crack ${s.crack1}`} />
      </div>
      {showText && (
        <div>
          <p className="text-white font-bold text-sm">منصة القيادة</p>
          <p className="text-gray-400 text-[10px]">والتحكم الأمني</p>
        </div>
      )}
    </motion.div>
  );
}
