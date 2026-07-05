import { useState } from "react";
import type { ReactNode } from "react";

interface TooltipButtonProps {
  icon: ReactNode;
  tooltip: string;
  onClick?: () => void;
  className?: string;
}

export default function TooltipButton({ icon, tooltip, onClick, className = "" }: TooltipButtonProps) {
  return (
    <button className={`tooltip-btn ${className}`} onClick={onClick}>
      {icon}
      <span className="tooltip">{tooltip}</span>
    </button>
  );
}
