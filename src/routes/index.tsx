import { createFileRoute } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useState } from "react";

import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  WHATSAPP_NUMBER,
  categories,
  filterProducts,
  formatPrice,
  orderLink,
  products,
  type Product,
} from "@/lib/products";
import { cn } from "@/lib/utils";

type CatalogSearch = { q?: string; cat?: string };

const title = "Mistary shop — каталог женской одежды";
const description =
  "Платья, тренчи, джинсы и свитеры Mistary shop с подробным описанием. Выберите вещь и закажите её в WhatsApp.";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): CatalogSearch => {
    const out: CatalogSearch = {};
    const q = search["q"];
    if ((typeof q === "string" || typeof q === "number") && String(q) !== "") out.q = String(q);
    const cat = search["cat"];
    if (typeof cat === "string" && cat !== "") out.cat = cat;
    return out;
  },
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

const chips: { id: string | undefined; label: string }[] = [
  { id: undefined, label: "Все" },
  ...categories,
];

function Index() {
  const { q: urlQuery = "", cat } = Route.useSearch();
  const navigate = Route.useNavigate();
  // The field keeps its own text: the URL updates a moment later and would drop fast typing.
  const [q, setQ] = useState(urlQuery);
  const [openId, setOpenId] = useState<string | null>(null);

  const category = categories.some((c) => c.id === cat) ? cat : undefined;
  const visible = filterProducts(products, q, category);
  const opened = products.find((p) => p.id === openId);

  function setQuery(value: string) {
    setQ(value);
    void navigate({
      to: ".",
      replace: true,
      resetScroll: false,
      search: (prev) => {
        const { q: _drop, ...rest } = prev;
        return value === "" ? rest : { ...rest, q: value };
      },
    });
  }

  function setCategory(id: string | undefined) {
    void navigate({
      to: ".",
      replace: true,
      resetScroll: false,
      search: (prev) => {
        const { cat: _drop, ...rest } = prev;
        return id === undefined ? rest : { ...rest, cat: id };
      },
    });
  }

  return (
    <div className="min-h-screen pb-[env(safe-area-inset-bottom)]">
      <header className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
        >
          <div className="absolute -top-32 -right-24 size-96 rounded-full bg-blush/60 blur-3xl" />
          <div className="absolute -top-20 -left-32 size-80 rounded-full bg-accent blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 sm:pt-16 sm:pb-12">
          <p className="text-xs font-medium tracking-[0.22em] text-muted-foreground uppercase">
            Каталог одежды
          </p>
          <h1 className="mt-3 font-display text-5xl leading-[1.05] font-medium tracking-tight sm:text-7xl">
            Mistary <span className="italic text-primary">shop</span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Выберите вещь, прочитайте описание и нажмите кнопку — в WhatsApp откроется готовое
            сообщение с заказом.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="sticky top-0 z-20 -mx-4 bg-background/85 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
          <form
            role="search"
            className="relative"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              enterKeyHint="search"
              autoComplete="off"
              aria-label="Поиск по названию"
              placeholder="Поиск по названию"
              value={q}
              onChange={(e) => setQuery(e.target.value)}
              className="h-12 w-full rounded-full border border-border bg-card pr-12 pl-12 text-base shadow-soft transition-shadow placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-hidden"
            />
            {q !== "" && (
              <button
                type="button"
                aria-label="Очистить поиск"
                onClick={() => setQuery("")}
                className="absolute top-1 right-1 flex size-10 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
          </form>

          <div
            role="group"
            aria-label="Категории"
            className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {chips.map(({ id, label }) => {
              const active = id === category;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(id)}
                  className={cn(
                    "h-10 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-hidden",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-secondary-foreground hover:bg-accent",
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <p role="status" className="mt-4 text-sm text-muted-foreground">
          Найдено товаров: {visible.length}
        </p>

        {visible.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <p className="font-display text-2xl">Ничего не нашлось</p>
            <p className="mt-2 text-muted-foreground">
              {q.trim() === ""
                ? "В этой категории пока нет товаров."
                : "Попробуйте другое название или выберите другую категорию."}
            </p>
            <button
              type="button"
              onClick={() => {
                setQ("");
                void navigate({ to: ".", search: {}, replace: true });
              }}
              className="mt-6 inline-flex h-11 cursor-pointer items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Показать все товары
            </button>
          </div>
        ) : (
          <ul className="mt-4 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {visible.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                eager={index < 3}
                onOpen={() => setOpenId(product.id)}
              />
            ))}
          </ul>
        )}
      </main>

      <footer className="mx-auto mt-16 max-w-6xl px-4 pb-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-secondary px-6 py-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-xl">Остались вопросы?</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Напишите нам — подскажем размер и наличие.
            </p>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-primary px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <WhatsAppIcon className="size-4" />
            Написать в WhatsApp
          </a>
        </div>
      </footer>

      <Dialog open={opened !== undefined} onOpenChange={(open) => !open && setOpenId(null)}>
        {opened && (
          <DialogContent className="max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-3xl gap-0 overflow-y-auto rounded-3xl border-0 bg-card p-0 shadow-lift sm:rounded-3xl">
            <div className="grid sm:grid-cols-2">
              <img
                src={opened.image}
                alt={opened.alt}
                width={800}
                height={1000}
                className="aspect-4/5 max-h-[45dvh] w-full object-cover object-top sm:max-h-none sm:h-full"
              />
              <div className="flex flex-col p-6 sm:p-8">
                <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
                  {categories.find((c) => c.id === opened.category)?.label}
                </p>
                <DialogTitle className="mt-2 font-display text-3xl leading-tight font-medium">
                  {opened.name}
                </DialogTitle>
                <p className="mt-3 text-2xl font-semibold text-primary">
                  {formatPrice(opened.price)}
                </p>
                <DialogDescription className="mt-4 text-[0.9375rem] leading-relaxed text-foreground/80">
                  {opened.description}
                </DialogDescription>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {opened.details.map((d) => (
                    <li
                      key={d}
                      className="rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 mb-6 text-sm text-muted-foreground">
                  Размер и наличие уточним в переписке.
                </p>
                <OrderButton product={opened} className="mt-auto" />
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}

function OrderButton({ product, className }: { product: Product; className?: string }) {
  return (
    <a
      href={orderLink(product)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Заказать в WhatsApp: ${product.name}`}
      className={cn(
        "flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-[background-color,scale] hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]",
        className,
      )}
    >
      <WhatsAppIcon className="size-[1.125rem] shrink-0" />
      Заказать в WhatsApp
    </a>
  );
}

function ProductCard({
  product,
  eager,
  onOpen,
}: {
  product: Product;
  eager: boolean;
  onOpen: () => void;
}) {
  return (
    <li className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-lift">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Подробнее: ${product.name}`}
        className="relative block cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      >
        <img
          src={product.image}
          alt={product.alt}
          width={800}
          height={1000}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className="aspect-4/5 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 rounded-full bg-card/90 px-3 py-1 text-xs font-medium backdrop-blur-sm">
          {categories.find((c) => c.id === product.category)?.label}
        </span>
      </button>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="min-w-0 font-display text-xl leading-tight font-medium text-balance">
            {product.name}
          </h2>
          <p className="shrink-0 text-lg font-semibold whitespace-nowrap text-primary">
            {formatPrice(product.price)}
          </p>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
        <button
          type="button"
          onClick={onOpen}
          className="mt-2 mb-4 cursor-pointer self-start text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
        >
          Читать описание
        </button>
        <OrderButton product={product} className="mt-auto" />
      </div>
    </li>
  );
}
