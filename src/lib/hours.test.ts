import { describe, expect, test } from "vitest";
import type { OpeningHours } from "@/types";
import { isOpenNow } from "./hours";

// Horario propio de la prueba, para que no dependa de los datos por confirmar.
const schedule: OpeningHours[] = [
  { label: "Prueba", days: [3, 4, 5, 6, 0], opens: "12:00", closes: "22:30" },
];

describe("isOpenNow en invierno (UTC-4)", () => {
  test.each([
    ["miércoles 11:59", "2026-07-15T11:59:59-04:00", false],
    ["miércoles 12:00", "2026-07-15T12:00:00-04:00", true],
    ["miércoles 22:29", "2026-07-15T22:29:59-04:00", true],
    ["miércoles 22:30", "2026-07-15T22:30:00-04:00", false],
    ["domingo 20:00, lunes en UTC", "2026-07-19T20:00:00-04:00", true],
    ["lunes 15:00", "2026-07-13T15:00:00-04:00", false],
    ["martes 15:00", "2026-07-14T15:00:00-04:00", false],
    ["martes 21:00, miércoles en UTC", "2026-07-14T21:00:00-04:00", false],
  ])("%s → %s", (_caso, fecha, esperado) => {
    expect(isOpenNow(new Date(fecha), schedule)).toBe(esperado);
  });
});

describe("isOpenNow en verano (UTC-3)", () => {
  test.each([
    ["miércoles 11:59", "2026-01-14T11:59:00-03:00", false],
    ["miércoles 12:00", "2026-01-14T12:00:00-03:00", true],
    ["domingo 22:29", "2026-01-18T22:29:00-03:00", true],
    ["domingo 22:30", "2026-01-18T22:30:00-03:00", false],
  ])("%s → %s", (_caso, fecha, esperado) => {
    expect(isOpenNow(new Date(fecha), schedule)).toBe(esperado);
  });
});

test("admite un turno que cruza la medianoche", () => {
  const late: OpeningHours[] = [
    { label: "Prueba", days: [6], opens: "20:00", closes: "01:00" },
  ];
  expect(isOpenNow(new Date("2026-07-18T23:00:00-04:00"), late)).toBe(true);
  expect(isOpenNow(new Date("2026-07-19T00:59:00-04:00"), late)).toBe(true);
  expect(isOpenNow(new Date("2026-07-19T01:00:00-04:00"), late)).toBe(false);
  expect(isOpenNow(new Date("2026-07-18T00:30:00-04:00"), late)).toBe(false);
});

test("usa por defecto el horario del negocio", () => {
  // Miércoles 18:00 y 04:00, hora de Chile.
  expect(isOpenNow(new Date("2026-07-15T18:00:00-04:00"))).toBe(true);
  expect(isOpenNow(new Date("2026-07-15T04:00:00-04:00"))).toBe(false);
});
