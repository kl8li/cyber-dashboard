import type { ReactNode } from "react";

interface GradientCardProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export default function GradientCard({ children, className = "", contentClassName = "" }: GradientCardProps) {
  return (
    <div className={`card-gradient-border ${className}`}>
      <div className={`card-content p-5 ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
}
