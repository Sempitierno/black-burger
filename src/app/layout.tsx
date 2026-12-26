import type { Metadata } from "next";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { Container } from "@/components/ui/container";
import { business } from "@/config/business";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${business.name} | Propuesta de diseño`,
    template: `%s | ${business.name}`,
  },
  description: `Propuesta de diseño para ${business.name}, ${business.city}. Sitio no oficial.`,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CL" className={fontVariables}>
      <body className="flex min-h-dvh flex-col bg-canvas font-sans text-ink antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:bg-ink focus:p-3 focus:text-canvas"
        >
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido" tabIndex={-1} className="flex-1 outline-none">
          <Container className="pt-10 md:pt-16">{children}</Container>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
