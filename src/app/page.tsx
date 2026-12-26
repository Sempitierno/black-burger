import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";
import { business } from "@/config/business";

// Provisional: la portada y el inicio se diseñan en las etapas 3 y 4.
export default function HomePage() {
  return (
    <>
      <SectionTitle as="h1">{business.name}</SectionTitle>
      <p className="mt-4 text-lg text-muted">Hamburguesería en {business.city}.</p>

      <h2 className="mt-10 font-title text-card">Modalidades</h2>
      <ul className="mt-3 mb-8 list-disc pl-5 text-lg">
        {business.orderModes.map((mode) => (
          <li key={mode.id}>{mode.label}</li>
        ))}
      </ul>

      <Button href="/carta">Ver la carta</Button>
    </>
  );
}
