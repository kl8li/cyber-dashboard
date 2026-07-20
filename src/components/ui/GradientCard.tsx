import type { ReactNode } from "react";

interface GradientCardProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export default function GradientCard({ children, className = "", contentClassName = "" }: GradientCardProps) {
  return (
    <div className={`glass ${className}`}>
      <div className={`p-5 ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
}
