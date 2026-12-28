import { describe, expect, it } from "vitest";

import { whatsappOrderUrl } from "@/lib/shop";

describe("whatsappOrderUrl", () => {
  it("opens the shop's chat with the product name and price in the message", () => {
    const url = new URL(whatsappOrderUrl({ name: "Юбка плиссе", price: 1490 }));

    expect(url.host).toBe("wa.me");
    expect(url.pathname).toBe("/31657659906");
    expect(url.searchParams.get("text")).toContain("Юбка плиссе, 1\u00a0490\u00a0₴");
  });
});
