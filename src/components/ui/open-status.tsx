"use client";

import { useSyncExternalStore } from "react";
import { business } from "@/config/business";
import { isOpenNow } from "@/lib/hours";

const CHECK_EVERY_MS = 15_000;

// Se vuelve a calcular cada 15 segundos y al volver a la pestaña.
function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, CHECK_EVERY_MS);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

// El HTML estático no afirma nada: el estado se calcula solo en el navegador.
const getServerSnapshot = () => null;
const getSnapshot = () => isOpenNow();

export function OpenStatus() {
  const isOpen = useSyncExternalStore<boolean | null>(subscribe, getSnapshot, getServerSnapshot);
  return <OpenStatusView isOpen={isOpen} />;
}

const icons = {
  open: (
    <>
      <circle cx="12" cy="12" r="11" className="fill-ink" />
      <path d="m7 12.5 3.5 3.5L17 9" className="stroke-canvas" />
    </>
  ),
  closed: (
    <>
      <circle cx="12" cy="12" r="10" className="stroke-ink" />
      <path d="m8.5 8.5 7 7m0-7-7 7" className="stroke-ink" />
    </>
  ),
  unknown: <circle cx="12" cy="12" r="10" className="stroke-line" />,
};

/** Solo presentación. `null`: todavía no se sabe. */
export function OpenStatusView({ isOpen }: { isOpen: boolean | null }) {
  const [icon, label] =
    isOpen === null
      ? [icons.unknown, "Revisando horario"]
      : isOpen
        ? [icons.open, "Abierto ahora"]
        : [icons.closed, "Cerrado ahora"];

  return (
    <div className="flex items-start gap-3">
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.5" className="size-7 flex-none" aria-hidden="true">
        {icon}
      </svg>
      <div>
        <p className="font-title text-2xl leading-7 font-extrabold">{label}</p>
        {business.openingHours.map((hours) => (
          <p key={hours.label} className="text-muted">
            {business.detailsConfirmed ? "Horario" : "Horario referencial"}:{" "}
            {hours.label.toLowerCase()}, {hours.opens} a {hours.closes}
          </p>
        ))}
      </div>
    </div>
  );
}
