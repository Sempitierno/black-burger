import type { Category, Product } from "@/types";

// DATOS FICTICIOS: nombres y precios de ejemplo, no son la carta real.
// No importar desde componentes: usar las funciones de src/lib/menu.ts.

export const categories: Category[] = [
  { id: "hamburguesas", name: "Hamburguesas" },
  { id: "acompanamientos", name: "Acompañamientos" },
  { id: "bebidas", name: "Bebidas" },
];

export const products: Product[] = [
  {
    id: "ejemplo-hamburguesa-1",
    categoryId: "hamburguesas",
    name: "Ejemplo: hamburguesa 1",
    description: "Producto ficticio, sin opciones.",
    price: 5000,
    options: [],
    isExample: true,
  },
  {
    id: "ejemplo-hamburguesa-2",
    categoryId: "hamburguesas",
    name: "Ejemplo: hamburguesa 2",
    description: "Producto ficticio, con opciones.",
    price: 6000,
    options: [
      { id: "opcion-sin-costo", name: "Opción sin costo", extraPrice: 0 },
      { id: "opcion-con-recargo", name: "Opción con recargo", extraPrice: 1000 },
    ],
    isExample: true,
  },
  {
    id: "ejemplo-hamburguesa-3",
    categoryId: "hamburguesas",
    name: "Ejemplo: hamburguesa 3",
    description: "Producto ficticio, sin opciones.",
    price: 7000,
    options: [],
    isExample: true,
  },
  {
    id: "ejemplo-acompanamiento-1",
    categoryId: "acompanamientos",
    name: "Ejemplo: acompañamiento 1",
    description: "Producto ficticio, sin opciones.",
    price: 2000,
    options: [],
    isExample: true,
  },
  {
    id: "ejemplo-acompanamiento-2",
    categoryId: "acompanamientos",
    name: "Ejemplo: acompañamiento 2",
    description: "Producto ficticio, sin opciones.",
    price: 3000,
    options: [],
    isExample: true,
  },
  {
    id: "ejemplo-bebida-1",
    categoryId: "bebidas",
    name: "Ejemplo: bebida 1",
    description: "Producto ficticio, sin opciones.",
    price: 1000,
    options: [],
    isExample: true,
  },
];
