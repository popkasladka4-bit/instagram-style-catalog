export const shop = {
  name: "Mistary shop",
  whatsappNumber: "+31657659906",
  currency: "₴",
};

export function formatPrice(price: number): string {
  const grouped = String(price).replace(/\B(?=(\d{3})+$)/g, "\u00a0");
  return `${grouped}\u00a0${shop.currency}`;
}

export function whatsappOrderUrl(product: { name: string; price: number }): string {
  const text = `Здравствуйте! Хочу заказать: ${product.name}, ${formatPrice(product.price)}.`;
  return `https://wa.me/${shop.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
