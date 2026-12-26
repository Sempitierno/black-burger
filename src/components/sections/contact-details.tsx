import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { business } from "@/config/business";

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="mb-2 font-title text-card">{label}</dt>
      {children}
    </div>
  );
}

export function ContactDetails() {
  return (
    <>
      {!business.detailsConfirmed && (
        <p className="mt-4 text-lg text-muted">Datos por confirmar con el local.</p>
      )}
      <dl className="mt-10 grid gap-10 text-lg md:grid-cols-3">
        <Detail label="Dirección">
          <dd>
            {business.streetAddress}, {business.city}
          </dd>
        </Detail>
        <Detail label="Teléfono">
          <dd>
            <Button variant="secondary" href={`tel:${business.phone.replaceAll(" ", "")}`}>
              {business.phone}
            </Button>
          </dd>
        </Detail>
        <Detail label="Horario">
          {business.openingHours.map((hours) => (
            <dd key={hours.label}>
              {hours.label}, {hours.opens} a {hours.closes}
            </dd>
          ))}
        </Detail>
      </dl>
    </>
  );
}
