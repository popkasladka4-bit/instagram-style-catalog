import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";

import { CatalogFilters } from "@/components/catalog-filters";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { filterProducts } from "@/lib/filter-products";
import { categories, products, type CategoryId } from "@/lib/products";
import { shop } from "@/lib/shop";

const title = `${shop.name}: каталог одежды`;
const description = `Каталог одежды ${shop.name}. Выберите вещь и закажите её в WhatsApp.`;

const searchSchema = z.object({
  category: z.string().default("").catch(""),
  q: z.string().default("").catch(""),
});

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  search: { middlewares: [stripSearchParams({ category: "", q: "" })] },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  // The field keeps its own text: the URL updates a moment later and would drop fast typing.
  const [query, setQuery] = useState(search.q);
  const category = categories.find(({ id }) => id === search.category)?.id ?? null;
  const visibleProducts = filterProducts(products, category, query);

  function updateSearch(next: { category?: string; q?: string }) {
    void navigate({
      search: (prev) => ({ ...prev, ...next }),
      replace: true,
      resetScroll: false,
    });
  }

  function changeQuery(q: string) {
    setQuery(q);
    updateSearch({ q });
  }

  function changeCategory(id: CategoryId | null) {
    updateSearch({ category: id ?? "" });
  }

  function reset() {
    setQuery("");
    updateSearch({ category: "", q: "" });
  }

  return (
    <main className="mx-auto max-w-5xl pb-[env(safe-area-inset-bottom)]">
      <header className="px-3 pt-6 pb-4 sm:px-4 sm:pt-12 sm:pb-6">
        <h1 className="font-display text-[clamp(1.75rem,9.6vw,5rem)] leading-none tracking-tight whitespace-nowrap">
          {shop.name}
        </h1>
        <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-snug text-muted-foreground sm:text-lg">
          Нажмите кнопку под вещью, и в WhatsApp откроется готовое сообщение с заказом.
        </p>
      </header>
      <CatalogFilters
        query={query}
        category={category}
        onQueryChange={changeQuery}
        onCategoryChange={changeCategory}
      />
      <p role="status" className="sr-only">
        Найдено товаров: {visibleProducts.length}
      </p>
      {visibleProducts.length > 0 ? (
        <ul className="grid grid-cols-2 gap-[3px] md:grid-cols-3">
          {visibleProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 2} />
          ))}
        </ul>
      ) : (
        <div className="px-3 py-10 sm:px-4">
          <p className="text-lg font-medium text-balance">
            {query.trim() === ""
              ? "В этой категории пока нет товаров."
              : "Ничего не нашлось. Попробуйте другое название или категорию."}
          </p>
          <Button type="button" className="mt-4 h-11 px-5 text-[0.9375rem]" onClick={reset}>
            Показать все товары
          </Button>
        </div>
      )}
    </main>
  );
}
