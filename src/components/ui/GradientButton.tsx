import type { ReactNode, ButtonHTMLAttributes } from "react";

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export default function GradientButton({ children, className = "", ...props }: GradientButtonProps) {
  return (
    <button className={`btn-gradient ${className}`} {...props}>
      <span>{children}</span>
    </button>
  );
}
