import type { ReactNode } from "react";

interface CardProps {
  as?: "div" | "article";
  /** Muestra la esquina cortada. Solo para lo que de verdad se destaca. */
  featured?: boolean;
  children: ReactNode;
}

const plain = "bg-surface";

// El espacio inferior mide más que el corte: el contenido nunca llega a tocarlo.
const cut =
  "relative isolate pb-16 before:absolute before:inset-0 before:-z-10 before:bg-surface " +
  "before:cut-corner-lg after:absolute after:right-0 after:bottom-0 after:h-9 after:w-12 " +
  "after:bg-ink after:cut-piece";

export function Card({ as: Tag = "div", featured = false, children }: CardProps) {
  return (
    <Tag className={`flex h-full flex-col p-5 ${featured ? cut : plain}`}>{children}</Tag>
  );
}
