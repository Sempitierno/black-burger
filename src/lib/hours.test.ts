import { describe, expect, test } from "vitest";
import type { OpeningHours, SpecialDate } from "@/types";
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

describe("fechas especiales", () => {
  // Fechas inventadas solo para la prueba. 2026-07-15 es miércoles y 2026-07-14, martes.
  const at = (fecha: string, special: SpecialDate[], hours = schedule) =>
    isOpenNow(new Date(fecha), hours, special);

  test("un día cerrado anula el horario habitual, solo ese día", () => {
    const special: SpecialDate[] = [{ date: "2026-07-15", closed: true }];
    expect(at("2026-07-15T15:00:00-04:00", special)).toBe(false);
    expect(at("2026-07-16T15:00:00-04:00", special)).toBe(true);
  });

  test("un horario distinto reemplaza al habitual", () => {
    const special: SpecialDate[] = [{ date: "2026-07-15", opens: "18:00", closes: "20:00" }];
    expect(at("2026-07-15T15:00:00-04:00", special)).toBe(false);
    expect(at("2026-07-15T18:00:00-04:00", special)).toBe(true);
    expect(at("2026-07-15T20:00:00-04:00", special)).toBe(false);
  });

  test("puede abrir un día que normalmente está cerrado", () => {
    const special: SpecialDate[] = [{ date: "2026-07-14", opens: "18:00", closes: "23:00" }];
    // En UTC ya es miércoles 15: se usa la fecha de Chile.
    expect(at("2026-07-14T21:00:00-04:00", special)).toBe(true);
  });

  test("respeta los turnos que cruzan la medianoche", () => {
    const late: OpeningHours[] = [
      { label: "Prueba", days: [3], opens: "20:00", closes: "01:00" },
    ];
    // Jueves cerrado: el turno del miércoles igual termina a la 01:00.
    expect(at("2026-07-16T00:30:00-04:00", [{ date: "2026-07-16", closed: true }], late)).toBe(true);
    // Miércoles cerrado: no queda turno para la madrugada del jueves.
    expect(at("2026-07-16T00:30:00-04:00", [{ date: "2026-07-15", closed: true }], late)).toBe(false);
  });
});
