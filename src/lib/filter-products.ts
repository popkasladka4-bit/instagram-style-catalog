import type { CategoryId, Product } from "@/lib/products";

function normalize(text: string): string {
  return text.toLowerCase().replaceAll("ё", "е").trim();
}

/** Keeps products in the category (any when null) whose name contains every word of the query. */
export function filterProducts(
  products: Product[],
  category: CategoryId | null,
  query: string,
): Product[] {
  const words = normalize(query).split(/\s+/);
  return products.filter((product) => {
    const name = normalize(product.name);
    return (
      (category === null || product.category === category) &&
      words.every((word) => name.includes(word))
    );
  });
}
