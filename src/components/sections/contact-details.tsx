import { business } from "@/config/business";

export function ContactDetails() {
  return (
    <>
      {!business.detailsConfirmed && (
        <p className="mt-2 text-neutral-300">Datos por confirmar con el local.</p>
      )}
      <dl className="mt-6 grid gap-5">
        <div>
          <dt className="font-semibold">Dirección</dt>
          <dd>
            {business.streetAddress}, {business.city}
          </dd>
        </div>
        <div>
          <dt className="font-semibold">Teléfono</dt>
          <dd>
            <a
              href={`tel:${business.phone.replaceAll(" ", "")}`}
              className="inline-block py-3 underline underline-offset-4"
            >
              {business.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-semibold">Horario</dt>
          {business.openingHours.map((hours) => (
            <dd key={hours.label}>
              {hours.label}, {hours.opens} a {hours.closes}
            </dd>
          ))}
        </div>
      </dl>
    </>
  );
}
