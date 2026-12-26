import Link from "next/link";
import { business } from "@/config/business";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/carta", label: "Carta" },
  { href: "/contacto", label: "Contacto" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-neutral-800">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-4 px-4 py-2">
        <p className="font-bold">{business.name}</p>
        <nav aria-label="Principal">
          <ul className="flex gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-block py-3 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
