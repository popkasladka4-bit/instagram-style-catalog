import { describe, expect, it } from "vitest";

import { filterProducts } from "@/lib/filter-products";
import type { CategoryId, Product } from "@/lib/products";

function product(name: string, category: CategoryId): Product {
  return { id: name, name, category, price: 1000, image: "", alt: "", tone: "" };
}

const catalog = [
  product("Чёрное платье", "dresses"),
  product("Красное платье", "dresses"),
  product("Чёрные брюки", "trousers"),
];

function names(category: CategoryId | null, query: string): string[] {
  return filterProducts(catalog, category, query).map(({ name }) => name);
}

describe("filterProducts", () => {
  it("shows every product with no category and an empty search", () => {
    expect(names(null, " ")).toEqual(["Чёрное платье", "Красное платье", "Чёрные брюки"]);
  });

  it("shows only the chosen category", () => {
    expect(names("dresses", "")).toEqual(["Чёрное платье", "Красное платье"]);
  });

  it("searches by name, ignoring case and ё/е", () => {
    expect(names(null, "ЧЕРН")).toEqual(["Чёрное платье", "Чёрные брюки"]);
  });

  it("applies the category and the search together", () => {
    expect(names("dresses", "чёрн")).toEqual(["Чёрное платье"]);
    expect(names("accessories", "чёрн")).toEqual([]);
  });
});
