import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface BaseProps {
  /** Un solo "primary" por pantalla. */
  variant?: "primary" | "secondary";
  children: ReactNode;
}

type ButtonProps = BaseProps &
  (
    | { href: string }
    | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">)
  );

const base =
  "inline-flex min-h-13 items-center justify-center px-7 py-3 text-lg font-bold " +
  "disabled:cursor-not-allowed";

const variants = {
  // El fondo va en ::before para que el corte no recorte el texto ni el anillo de foco.
  primary:
    "relative isolate text-canvas before:absolute before:inset-0 before:-z-10 before:bg-ink " +
    "before:cut-corner hover:before:bg-ink-soft active:before:bg-muted " +
    "disabled:text-muted disabled:before:bg-line",
  secondary:
    "border-2 border-ink text-ink hover:bg-surface active:bg-line " +
    "disabled:border-line disabled:bg-transparent disabled:text-muted",
};

export function Button({ variant = "primary", children, ...props }: ButtonProps) {
  const className = `${base} ${variants[variant]}`;

  if (props.href !== undefined) {
    // next/link es solo para rutas internas; tel: y enlaces externos usan <a>.
    return props.href.startsWith("/") ? (
      <Link href={props.href} className={className}>
        {children}
      </Link>
    ) : (
      <a href={props.href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" {...props} className={`${className} cursor-pointer`}>
      {children}
    </button>
  );
}
