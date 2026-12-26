import { formatCLP } from "@/lib/format";

export function Price({ amount }: { amount: number }) {
  return <p className="font-title text-price">{formatCLP(amount)}</p>;
}
