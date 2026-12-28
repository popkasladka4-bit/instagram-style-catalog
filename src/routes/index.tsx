import { createFileRoute } from "@tanstack/react-router";

import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { shop } from "@/lib/shop";

const title = `${shop.name}: каталог одежды`;
const description = `Каталог одежды ${shop.name}. Выберите вещь и закажите её в WhatsApp.`;

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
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
  return (
    <main className="mx-auto max-w-5xl pb-[env(safe-area-inset-bottom)]">
      <header className="px-3 pt-6 pb-5 sm:px-4 sm:pt-12 sm:pb-8">
        <h1 className="font-display text-[clamp(1.75rem,9.6vw,5rem)] leading-none tracking-tight whitespace-nowrap">
          {shop.name}
        </h1>
        <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-snug text-muted-foreground sm:text-lg">
          Нажмите кнопку под вещью, и в WhatsApp откроется готовое сообщение с заказом.
        </p>
      </header>
      <ul className="grid grid-cols-2 gap-[3px] md:grid-cols-3">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} priority={index < 2} />
        ))}
      </ul>
    </main>
  );
}
