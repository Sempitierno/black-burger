import { formatCLP } from "@/lib/format";
import type { Product } from "@/types";
import { Card } from "./card";
import { Price } from "./price";

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

/** Versión tipográfica, sin foto: el nombre y el precio son la imagen. */
export function ProductCard({ product, featured }: ProductCardProps) {
  return (
    <Card as="article" featured={featured}>
      <h3 className="font-title text-title text-balance">{product.name}</h3>
      <p className="mt-3 text-muted">{product.description}</p>
      {product.options.length > 0 && (
        <ul className="mt-3 list-disc pl-5 text-muted">
          {product.options.map((option) => (
            <li key={option.id}>
              {option.name}
              {option.extraPrice > 0 && ` (+${formatCLP(option.extraPrice)})`}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto pt-8">
        <Price amount={product.price} />
      </div>
    </Card>
  );
}
