import { describe, expect, it } from "vitest";
import { isBolChoixDuChef, modeFromOrderType, modePrice, modePriceCents } from "@/lib/mode-pricing";

describe("mode pricing rules", () => {
  it("pickup = affiche x 1.15, delivery = affiche x 1.20", () => {
    expect(modePrice(10, "pickup")).toBe(11.5);
    expect(modePrice(10, "delivery")).toBe(12);
    expect(modePrice(11.99, "delivery")).toBe(14.39);
    expect(modePriceCents(1199, "pickup")).toBe(1379);
  });
  it("Bol Choix du Chef = x 1.40 in every mode", () => {
    expect(isBolChoixDuChef("Bol Choix du Chef")).toBe(true);
    expect(modePrice(5, "pickup", { name: "Bol Choix du Chef" })).toBe(7);
    expect(modePriceCents(500, "delivery", { name: "Bol Choix du Chef 2" })).toBe(700);
  });
  it("maps order types", () => {
    expect(modeFromOrderType("DELIVERY")).toBe("delivery");
    expect(modeFromOrderType("PICKUP")).toBe("pickup");
  });
});

import { itemPriceForMode, newLine, repriceCart, unitPriceFor } from "@/lib/cart";
import { menuItems } from "@/data/menu";

describe("cart shows the price the server charges", () => {
  const item = menuItems.find((i) => i.affiche != null && i.price !== null && i.isAvailable)!;
  const find = (id: string) => menuItems.find((i) => i.id === id) ?? null;

  it("item price follows the mode", () => {
    expect(itemPriceForMode(item, "pickup")).toBe(
      modePrice(item.affiche!, "pickup", { name: item.nameEn }),
    );
    expect(itemPriceForMode(item, "delivery")).toBe(
      modePrice(item.affiche!, "delivery", { name: item.nameEn }),
    );
    expect(itemPriceForMode(item, "delivery")!).toBeGreaterThan(itemPriceForMode(item, "pickup")!);
  });
  it("a new line is priced for the active mode and re-priced when the mode changes", () => {
    const line = newLine(item, 2, "", {}, "delivery");
    expect(line.unitPrice).toBe(unitPriceFor(item, {}, "delivery"));
    const back = repriceCart([line], "pickup", find)[0]!;
    expect(back.unitPrice).toBe(unitPriceFor(item, {}, "pickup"));
    expect(repriceCart([back], "delivery", find)[0]!.unitPrice).toBe(line.unitPrice);
  });
  it("UI cents equal server cents for every orderable item, in both modes", () => {
    for (const it of menuItems.filter((i) => i.affiche != null && i.price !== null)) {
      for (const mode of ["pickup", "delivery"] as const) {
        const ui = Math.round((itemPriceForMode(it, mode) as number) * 100);
        const server = modePriceCents(Math.round(it.affiche! * 100), mode, { name: it.nameEn });
        expect(ui).toBe(server);
      }
    }
  });
});
