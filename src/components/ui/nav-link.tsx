"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const isCurrent = usePathname() === href;

  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      className="inline-flex min-h-touch min-w-touch items-center justify-center decoration-2 underline-offset-8 hover:underline active:text-muted aria-[current=page]:font-bold aria-[current=page]:underline"
    >
      {children}
    </Link>
  );
}
