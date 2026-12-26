import type { Metadata } from "next";
import { ContactDetails } from "@/components/sections/contact-details";

export const metadata: Metadata = { title: "Contacto" };

export default function ContactPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Contacto</h1>
      <ContactDetails />
    </>
  );
}
