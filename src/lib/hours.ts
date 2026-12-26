import { business } from "@/config/business";
import type { OpeningHours } from "@/types";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const localTime = new Intl.DateTimeFormat("en-US", {
  timeZone: business.timeZone,
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

/**
 * Indica si el local está abierto en ese instante, según la hora de Chile.
 * Abre a la hora exacta de apertura y ya está cerrado a la hora exacta de cierre.
 * No considera feriados.
 */
export function isOpenNow(
  fecha: Date = new Date(),
  schedule: OpeningHours[] = business.openingHours,
): boolean {
  const parts = Object.fromEntries(
    localTime.formatToParts(fecha).map(({ type, value }) => [type, value]),
  );
  const today = WEEKDAYS.indexOf(parts.weekday);
  const yesterday = (today + 6) % 7;
  const now = Number(parts.hour) * 60 + Number(parts.minute);

  return schedule.some(({ days, opens, closes }) => {
    const start = toMinutes(opens);
    const end = toMinutes(closes);
    const includes = (day: number) => days.some((d) => d === day);

    if (end > start) return includes(today) && now >= start && now < end;
    // El turno cruza la medianoche.
    return (includes(today) && now >= start) || (includes(yesterday) && now < end);
  });
}
