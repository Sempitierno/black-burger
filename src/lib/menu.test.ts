import { expect, test } from "vitest";
import { getCategories, getProductById, getProducts } from "./menu";

test("la carta de ejemplo es coherente", async () => {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const categoryIds = categories.map((category) => category.id);

  expect(products).toHaveLength(6);
  expect(new Set(products.map((product) => product.id)).size).toBe(6);
  for (const product of products) {
    expect(product.isExample).toBe(true);
    expect(product.name).toMatch(/^Ejemplo: /);
    expect(categoryIds).toContain(product.categoryId);
    expect(Number.isInteger(product.price)).toBe(true);
    expect(product.options.every((o) => Number.isInteger(o.extraPrice))).toBe(true);
  }
});

test("getProductById encuentra por id o devuelve undefined", async () => {
  const [first] = await getProducts();
  expect(await getProductById(first.id)).toEqual(first);
  expect(await getProductById("no-existe")).toBeUndefined();
});
