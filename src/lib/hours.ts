import { business } from "@/config/business";
import type { OpeningHours, SpecialDate } from "@/types";

const DAY_MS = 24 * 60 * 60 * 1000;

const localTime = new Intl.DateTimeFormat("en-US", {
  timeZone: business.timeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

type Shift = Pick<OpeningHours, "opens" | "closes">;

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

/** Turnos de un día del calendario. Una fecha especial reemplaza el horario habitual. */
function getShifts(day: Date, schedule: OpeningHours[], specialDates: SpecialDate[]): Shift[] {
  const isoDate = day.toISOString().slice(0, 10);
  const special = specialDates.find(({ date }) => date === isoDate);
  if (special) return special.closed ? [] : [special];

  return schedule.filter(({ days }) => days.some((weekday) => weekday === day.getUTCDay()));
}

/**
 * Indica si el local está abierto en ese instante, según la hora de Chile.
 * Abre a la hora exacta de apertura y ya está cerrado a la hora exacta de cierre.
 * Un turno que cruza la medianoche pertenece al día en que empezó.
 */
export function isOpenNow(
  fecha: Date = new Date(),
  schedule: OpeningHours[] = business.openingHours,
  specialDates: SpecialDate[] = business.specialDates,
): boolean {
  const parts = Object.fromEntries(
    localTime.formatToParts(fecha).map(({ type, value }) => [type, value]),
  );
  // Día del calendario chileno, representado en UTC para poder restar días sin cambios de hora.
  const today = new Date(`${parts.year}-${parts.month}-${parts.day}T00:00:00Z`);
  const yesterday = new Date(today.getTime() - DAY_MS);
  const now = Number(parts.hour) * 60 + Number(parts.minute);

  const openFromToday = getShifts(today, schedule, specialDates).some(({ opens, closes }) => {
    const start = toMinutes(opens);
    const end = toMinutes(closes);
    return now >= start && (end <= start || now < end);
  });
  const openFromYesterday = getShifts(yesterday, schedule, specialDates).some(
    ({ opens, closes }) => toMinutes(closes) <= toMinutes(opens) && now < toMinutes(closes),
  );

  return openFromToday || openFromYesterday;
}
