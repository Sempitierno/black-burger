import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test } from "vitest";
import { business } from "@/config/business";
import { OpenStatus, OpenStatusView } from "./open-status";

const confirmed = business.detailsConfirmed;
afterEach(() => {
  business.detailsConfirmed = confirmed;
});

test("el HTML estático no afirma si está abierto o cerrado", () => {
  const html = renderToStaticMarkup(<OpenStatus />);
  expect(html).toContain("Revisando horario");
  expect(html).not.toMatch(/Abierto|Cerrado/);
});

test("abierto y cerrado se distinguen por texto y por ícono", () => {
  const open = renderToStaticMarkup(<OpenStatusView isOpen />);
  const closed = renderToStaticMarkup(<OpenStatusView isOpen={false} />);
  const icon = (html: string) => html.match(/<svg.*<\/svg>/)?.[0];

  expect(open).toContain("Abierto ahora");
  expect(closed).toContain("Cerrado ahora");
  expect(icon(open)).not.toBe(icon(closed));
});

test("el horario es referencial hasta que se confirme", () => {
  business.detailsConfirmed = false;
  expect(renderToStaticMarkup(<OpenStatusView isOpen />)).toContain("Horario referencial");
  business.detailsConfirmed = true;
  expect(renderToStaticMarkup(<OpenStatusView isOpen />)).not.toContain("referencial");
});
