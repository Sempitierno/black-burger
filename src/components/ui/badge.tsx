import type { ReactNode } from "react";

interface BadgeProps {
  variant?: "solid" | "outline";
  children: ReactNode;
}

const variants = {
  solid: "border-ink bg-ink text-canvas",
  outline: "border-muted text-ink",
};

export function Badge({ variant = "outline", children }: BadgeProps) {
  return (
    <span
      className={`inline-block border-2 px-2 font-title text-label ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
