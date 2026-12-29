import { describe, expect, it } from "vitest";

import { filterProducts, orderLink, products } from "@/lib/products";

describe("catalog", () => {
  it("gives every product a description", () => {
    for (const p of products) {
      expect(p.summary.length, p.id).toBeGreaterThan(10);
      expect(p.description.length, p.id).toBeGreaterThan(60);
    }
  });

  it("opens WhatsApp with the product name and price in the message", () => {
    const url = new URL(orderLink({ name: "Сатиновое платье", price: 2490 }));
    expect(url.origin + url.pathname).toBe("https://wa.me/31657659906");
    expect(url.searchParams.get("text")).toBe(
      "Здравствуйте! Хочу заказать: Сатиновое платье, 2\u00a0490\u00a0₴.",
    );
  });

  it("filters by category and by name", () => {
    expect(filterProducts(products, "", "tops").map((p) => p.id)).toEqual(["sweater", "blazer"]);
    expect(filterProducts(products, "  джинс", undefined).map((p) => p.id)).toEqual(["jeans"]);
    expect(filterProducts(products, "", "accessories")).toEqual([]);
  });

  it("finds a name by every word of the query and treats ё as е", () => {
    expect(filterProducts(products, "объемный", undefined)).toEqual([]);
    expect(filterProducts(products, "свитер косами", undefined).map((p) => p.id)).toEqual([
      "sweater",
    ]);
    expect(filterProducts(products, "тренч платье", undefined)).toEqual([]);
    expect(
      filterProducts([{ ...products[0]!, name: "Тёплый шарф" }], "теплый", undefined),
    ).toHaveLength(1);
  });
});
