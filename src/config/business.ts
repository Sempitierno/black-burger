import type { OpeningHours, OrderMode } from "@/types";

/** Única fuente de datos del negocio. No repetir estos valores en otros archivos. */
export const business = {
  name: "Black Burger",
  city: "San Vicente de Tagua Tagua",
  country: "Chile",
  timeZone: "America/Santiago",

  // TODO: confirmar dirección con el dueño.
  streetAddress: "Luis Brown 64",

  // TODO: confirmar teléfono con el dueño.
  phone: "+56 9 9757 9700",
  // TODO: confirmar si el teléfono es WhatsApp. No enlazar a WhatsApp mientras sea null.
  phoneIsWhatsApp: null as boolean | null,

  // TODO: confirmar horario con el dueño.
  openingHours: [
    {
      label: "Miércoles a domingo",
      days: [3, 4, 5, 6, 0],
      opens: "13:00",
      closes: "23:30",
    },
  ] satisfies OpeningHours[] as OpeningHours[],

  orderModes: [
    { id: "delivery", label: "Delivery" },
    { id: "retiro", label: "Retiro en el local" },
    { id: "mesa", label: "Consumo en mesa" },
  ] satisfies { id: OrderMode; label: string }[],

  // TODO: cambiar a true cuando dirección, teléfono y horario estén confirmados.
  detailsConfirmed: false as boolean,
};
