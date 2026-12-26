import type { Metadata } from "next";
import { ContactDetails } from "@/components/sections/contact-details";
import { SectionTitle } from "@/components/ui/section-title";

export const metadata: Metadata = { title: "Contacto" };

export default function ContactPage() {
  return (
    <>
      <SectionTitle as="h1">Contacto</SectionTitle>
      <ContactDetails />
    </>
  );
}
