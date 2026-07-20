import type { ReactNode } from "react";

interface TooltipButtonProps {
  icon: ReactNode;
  tooltip: string;
  onClick?: () => void;
  className?: string;
}

export default function TooltipButton({ icon, tooltip, onClick, className = "" }: TooltipButtonProps) {
  return (
    <button className={`btn-icon relative group ${className}`} onClick={onClick}>
      {icon}
      <span className="absolute -top-1 left-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-[#0B0B0F] border border-white/[0.08] text-white text-xs px-2 py-1 rounded-md whitespace-nowrap z-50">
        {tooltip}
      </span>
    </button>
  );
}
