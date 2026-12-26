import type { ReactNode } from "react";
import { CutDivider } from "./cut-divider";

interface SectionTitleProps {
  /** h1: título de la página. h2: sección, con separador. */
  as?: "h1" | "h2";
  id?: string;
  children: ReactNode;
}

export function SectionTitle({ as = "h2", id, children }: SectionTitleProps) {
  if (as === "h1") {
    return (
      <h1 id={id} className="font-title text-display text-balance">
        {children}
      </h1>
    );
  }

  return (
    <div>
      <h2 id={id} className="font-title text-title text-balance">
        {children}
      </h2>
      <div className="mt-2">
        <CutDivider />
      </div>
    </div>
  );
}
