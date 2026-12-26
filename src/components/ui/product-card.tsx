import { formatCLP } from "@/lib/format";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="rounded border border-neutral-700 p-4">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-semibold">{product.name}</h3>
        <p>{formatCLP(product.price)}</p>
      </div>
      <p className="mt-1 text-neutral-300">{product.description}</p>
      {product.options.length > 0 && (
        <ul className="mt-2 list-disc pl-5 text-sm text-neutral-300">
          {product.options.map((option) => (
            <li key={option.id}>
              {option.name}
              {option.extraPrice > 0 && ` (+${formatCLP(option.extraPrice)})`}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
