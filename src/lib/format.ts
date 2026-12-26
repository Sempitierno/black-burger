const clp = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  maximumFractionDigits: 0,
  useGrouping: "always",
});

/** 8990 → "$8.990" */
export function formatCLP(precio: number): string {
  return clp.format(precio);
}
