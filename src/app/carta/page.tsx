import type { Metadata } from "next";
import { MenuList } from "@/components/sections/menu-list";
import { getCategories, getProducts } from "@/lib/menu";

export const metadata: Metadata = { title: "Carta" };

export default async function MenuPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  return (
    <>
      <h1 className="text-3xl font-bold">Carta</h1>
      {products.some((product) => product.isExample) && (
        <p className="mt-2 text-neutral-300">
          Productos y precios de ejemplo. No corresponden a la carta real.
        </p>
      )}
      <MenuList categories={categories} products={products} />
    </>
  );
}
