import type { Metadata } from "next";
import { MenuList } from "@/components/sections/menu-list";
import { SectionTitle } from "@/components/ui/section-title";
import { getCategories, getProducts } from "@/lib/menu";

export const metadata: Metadata = { title: "Carta" };

export default async function MenuPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  return (
    <>
      <SectionTitle as="h1">Carta</SectionTitle>
      {products.some((product) => product.isExample) && (
        <p className="mt-4 text-lg text-muted">
          Productos y precios de ejemplo. No corresponden a la carta real.
        </p>
      )}
      <MenuList categories={categories} products={products} />
    </>
  );
}
