import { WhatsAppIcon } from "@/components/whatsapp-icon";
import type { Product } from "@/lib/products";
import { formatPrice, whatsappOrderUrl } from "@/lib/shop";
import { cn } from "@/lib/utils";

export function ProductCard({ product, priority }: { product: Product; priority: boolean }) {
  return (
    <li className={cn("flex flex-col", product.tone)}>
      <img
        src={product.image}
        alt={product.alt}
        width={800}
        height={1000}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="aspect-4/5 w-full object-cover"
      />
      <div className="flex flex-1 flex-col px-2 pt-2.5 pb-2 sm:px-4 sm:pt-4 sm:pb-4">
        <h2 className="text-[0.9375rem] leading-tight font-medium text-balance sm:text-lg">
          {product.name}
        </h2>
        <p className="mt-1.5 mb-3 font-display text-lg leading-none [word-spacing:0.12em] sm:text-xl">
          {formatPrice(product.price)}
        </p>
        <a
          href={whatsappOrderUrl(product)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Заказать в WhatsApp: ${product.name}`}
          className="mt-auto flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-primary px-1.5 text-[0.8125rem] leading-tight font-semibold text-primary-foreground transition-[background-color,scale] hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.97] sm:text-base"
        >
          <WhatsAppIcon className="size-4 shrink-0 sm:size-5" />
          Заказать в WhatsApp
        </a>
      </div>
    </li>
  );
}
