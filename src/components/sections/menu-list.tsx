import { ProductCard } from "@/components/ui/product-card";
import { SectionTitle } from "@/components/ui/section-title";
import type { Category, Product } from "@/types";

interface MenuListProps {
  categories: Category[];
  products: Product[];
}

export function MenuList({ categories, products }: MenuListProps) {
  return categories.map((category) => (
    <section key={category.id} aria-labelledby={category.id} className="mt-section">
      <SectionTitle id={category.id}>{category.name}</SectionTitle>
      <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {products
          .filter((product) => product.categoryId === category.id)
          .map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
      </ul>
    </section>
  ));
}
