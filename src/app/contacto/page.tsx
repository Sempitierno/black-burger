import type { Metadata } from "next";
import { ContactDetails } from "@/components/sections/contact-details";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

export const metadata: Metadata = { title: "Contacto" };

export default function ContactPage() {
  return (
    <Container className="pt-10 md:pt-16">
      <SectionTitle as="h1">Contacto</SectionTitle>
      <ContactDetails />
    </Container>
  );
}
