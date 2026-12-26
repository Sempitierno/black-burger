import type { Metadata } from "next";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { business } from "@/config/business";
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
    <html lang="es-CL">
      <body className="flex min-h-dvh flex-col bg-neutral-950 text-neutral-100 antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:bg-neutral-100 focus:p-3 focus:text-neutral-950"
        >
          Saltar al contenido
        </a>
        <SiteHeader />
        <main
          id="contenido"
          tabIndex={-1}
          className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 outline-none"
        >
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
