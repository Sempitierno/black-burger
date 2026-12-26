import type { OpeningHours, OrderMode, SpecialDate } from "@/types";

/** Única fuente de datos del negocio. No repetir estos valores en otros archivos. */
export const business = {
  name: "Black Burger",
  city: "San Vicente de Tagua Tagua",
  country: "Chile",
  timeZone: "America/Santiago",

  // TODO: reemplazar por el logo original (SVG, AI o PDF). Este archivo mide solo 447 px.
  logo: { src: "/media/logo-black-burger.webp", width: 447, height: 447 },

  // TODO: confirmar dirección.
  streetAddress: "Luis Brown 64",

  // TODO: confirmar teléfono.
  phone: "+56 9 9757 9700",
  // TODO: confirmar si el teléfono es WhatsApp. No enlazar a WhatsApp mientras sea null.
  phoneIsWhatsApp: null as boolean | null,

  // TODO: confirmar horario.
  openingHours: [
    {
      label: "Miércoles a domingo",
      days: [3, 4, 5, 6, 0],
      opens: "13:00",
      closes: "23:30",
    },
  ] satisfies OpeningHours[] as OpeningHours[],

  // Feriados y excepciones, por confirmar con el local. Formatos:
  //   { date: "AAAA-MM-DD", closed: true }
  //   { date: "AAAA-MM-DD", opens: "HH:mm", closes: "HH:mm" }
  specialDates: [] as SpecialDate[],

  orderModes: [
    { id: "delivery", label: "Delivery" },
    { id: "retiro", label: "Retiro en el local" },
    { id: "mesa", label: "Consumo en mesa" },
  ] satisfies { id: OrderMode; label: string }[],

  // TODO: cambiar a true cuando dirección, teléfono y horario estén confirmados.
  detailsConfirmed: false as boolean,
};
