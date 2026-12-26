import { categories, products } from "@/data/menu";
import type { Category, Product } from "@/types";

// Único acceso a la carta. Son asíncronas para poder reemplazar los datos
// locales por un backend sin cambiar los componentes.

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProductById(id: string): Promise<Product | undefined> {
  return products.find((product) => product.id === id);
}
