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
