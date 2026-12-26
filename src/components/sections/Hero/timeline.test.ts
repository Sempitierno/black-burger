import { expect, test } from "vitest";
import { getHeroState, getLayout, getLoadOrder } from "./timeline";

const small = getLayout({ width: 328, height: 182, center: 380 }, { top: 220, bottom: 560 });
const tall = getLayout({ width: 380, height: 440, center: 450 }, { top: 220, bottom: 700 });
const desktop = getLayout({ width: 560, height: 700, center: 400 }, null);

test("los textos se ocultan solo donde la hamburguesa separada no cabe", () => {
  expect(small.hidesText).toBe(true);
  expect(tall.hidesText).toBe(false);
  expect(desktop.hidesText).toBe(false);
});

test("en pantallas bajas los textos se van en el primer 10 % y vuelven al final", () => {
  expect(getHeroState(0, small).text).toBe(1);
  expect(getHeroState(0.1, small).text).toBe(0);
  expect(getHeroState(0.5, small).text).toBe(0);
  expect(getHeroState(0.9, small).text).toBe(1);
});

test("los textos vuelven cuando la hamburguesa ya está armada y en su lugar", () => {
  const state = getHeroState(0.8, small);
  expect(state.text).toBe(0);
  expect(state.sequence).toBe(1);
  expect(state.y).toBeCloseTo(0);
  expect(state.scale * small.start).toBeCloseTo(small.end);
});

test("la hamburguesa crece al ocultar los textos", () => {
  expect(getHeroState(0.3, small).scale).toBeGreaterThan(1.5);
  expect(getHeroState(0.3, desktop)).toMatchObject({ scale: 1, y: 0, text: 1 });
});

test("hay un tramo final sin cambios", () => {
  expect(getHeroState(0.88, small)).toEqual(getHeroState(1, small));
  expect(getHeroState(1, small)).toMatchObject({ sequence: 1, text: 1, photo: 1 });
});

test.each([1, 2, 60, 96])("carga %i cuadros una sola vez, con los extremos primero", (count) => {
  const order = getLoadOrder(count);
  expect(order[0]).toBe(count - 1);
  expect([...order].sort((a, b) => a - b)).toEqual(Array.from({ length: count }, (_, i) => i));
});
