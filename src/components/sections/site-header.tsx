import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { NavLink } from "@/components/ui/nav-link";
import { business } from "@/config/business";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/carta", label: "Carta" },
  { href: "/contacto", label: "Contacto" },
];

export function SiteHeader() {
  return (
    // En la portada queda fijo: acompaña el recorrido sin dejar un hueco arriba.
    <header className="border-b-2 border-line bg-canvas in-[:has([data-hero])]:sticky in-[:has([data-hero])]:top-0 in-[:has([data-hero])]:z-20">
      <Container className="flex flex-wrap items-center justify-between gap-x-2 py-3">
        <Link href="/" className="flex min-h-touch items-center gap-2">
          <Logo width={44} alt="" />
          <span className="font-title text-2xl leading-none font-black">{business.name}</span>
        </Link>
        <nav aria-label="Principal">
          <ul className="flex gap-1 md:gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href}>{link.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
