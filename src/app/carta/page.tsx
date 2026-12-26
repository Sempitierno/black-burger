import type { Metadata } from "next";
import { MenuList } from "@/components/sections/menu-list";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { getCategories, getProducts } from "@/lib/menu";

export const metadata: Metadata = { title: "Carta" };

export default async function MenuPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  return (
    <Container className="pt-10 md:pt-16">
      <SectionTitle as="h1">Carta</SectionTitle>
      {products.some((product) => product.isExample) && (
        <p className="mt-4 text-lg text-muted">
          Productos y precios de ejemplo. No corresponden a la carta real.
        </p>
      )}
      <MenuList categories={categories} products={products} />
    </Container>
  );
}
