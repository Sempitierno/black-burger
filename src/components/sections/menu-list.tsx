import { ProductCard } from "@/components/ui/product-card";
import type { Category, Product } from "@/types";

interface MenuListProps {
  categories: Category[];
  products: Product[];
}

export function MenuList({ categories, products }: MenuListProps) {
  return categories.map((category) => (
    <section key={category.id} aria-labelledby={category.id} className="mt-8">
      <h2 id={category.id} className="text-xl font-semibold">
        {category.name}
      </h2>
      <ul className="mt-3 grid gap-3">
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
