import Link from "next/link";
import { business } from "@/config/business";

export default function HomePage() {
  return (
    <>
      <h1 className="text-3xl font-bold">{business.name}</h1>
      <p className="mt-2 text-neutral-300">Hamburguesería en {business.city}.</p>

      <h2 className="mt-8 text-xl font-semibold">Modalidades</h2>
      <ul className="mt-2 list-disc pl-5">
        {business.orderModes.map((mode) => (
          <li key={mode.id}>{mode.label}</li>
        ))}
      </ul>

      <Link href="/carta" className="mt-6 inline-block py-3 underline underline-offset-4">
        Ver la carta
      </Link>
    </>
  );
}
