import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { takeoutPromos, takeoutPromosFor } from "@/data/takeout-promos";
import { TakeoutPromos } from "@/components/order/takeout-promos";
import { menuItems } from "@/data/menu";
import { menuRepository } from "@/lib/menu-repository";
import { validateOrder, type CheckoutRequest } from "@/lib/orders/order-service";

describe("takeout promos are phone-only, pickup-display-only", () => {
  it("has exactly the three promos of the notes, at the v3 pickup prices", () => {
    expect(takeoutPromos.map((p) => [p.nameFr, p.price])).toEqual([
      ['Promo — Une pizza large 14"', 16.99],
      ["Promo — Repas familial", 40.99],
      ["Promo — Super familial", 59.99],
    ]);
  });

  it("shows in pickup mode and never in delivery mode", () => {
    expect(takeoutPromosFor("pickup")).toHaveLength(3);
    expect(takeoutPromosFor("delivery")).toHaveLength(0);
    const pickup = renderToStaticMarkup(<TakeoutPromos mode="pickup" lang="fr" />);
    expect(pickup).toContain("Repas familial");
    expect(pickup).toContain("40,99");
    expect(pickup).toContain("tel:");
    expect(pickup).toContain("450-999-4999");
    expect(renderToStaticMarkup(<TakeoutPromos mode="delivery" lang="fr" />)).toBe("");
    expect(renderToStaticMarkup(<TakeoutPromos mode="delivery" lang="en" />)).toBe("");
    expect(renderToStaticMarkup(<TakeoutPromos mode="delivery" lang="es" />)).toBe("");
  });

  it("shows all three Spanish descriptions and the restaurant phone link", () => {
    const html = renderToStaticMarkup(<TakeoutPromos mode="pickup" lang="es" />);
    expect(html).toContain("Pedir por teléfono");
    expect(html).toContain('href="tel:+14509994999"');
    for (const promo of takeoutPromos) {
      expect(html).toContain(promo.nameEs);
      expect(html).toContain(promo.descriptionEs);
    }
  });

  it("offers no way to order online (no button, no cart link)", () => {
    const html = renderToStaticMarkup(<TakeoutPromos mode="pickup" lang="en" />);
    expect(html).not.toMatch(/<button/i);
    expect(html).not.toMatch(/cart|checkout|add to/i);
  });

  it("is not part of the online menu, the repository or the cart", () => {
    for (const p of takeoutPromos) {
      expect(menuItems.some((i) => i.id === p.id)).toBe(false);
      expect(menuRepository.getItem(p.id)).toBeNull();
      expect(menuRepository.getItems(null).some((i) => i.id === p.id)).toBe(false);
    }
    expect(
      menuItems.some((i) => /emporter seulement|takeout only/i.test(i.nameFr + i.nameEn)),
    ).toBe(false);
  });

  it("a checkout carrying a promo id is refused, pickup and delivery", () => {
    for (const orderType of ["PICKUP", "DELIVERY"] as const) {
      for (const promo of takeoutPromos) {
        const report = validateOrder({
          locationId: "loc-ndg-somerled",
          orderType,
          lines: [{ itemId: promo.id, quantity: 1, notes: "", selections: {} }],
          customer: { name: "Test", phone: "4509994999", email: "t@example.com" },
          deliveryAddress: orderType === "DELIVERY" ? "1 rue Test, Montréal" : null,
          notes: "",
        } as CheckoutRequest);
        expect(report.valid).toBe(false);
        expect(report.errors.some((e) => e.code === "menu_changed")).toBe(true);
      }
    }
  });
});
