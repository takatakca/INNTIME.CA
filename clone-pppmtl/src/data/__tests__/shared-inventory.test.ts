import { describe, expect, it } from "vitest";
import { cloverSnapshot, cloverItemForSite } from "@/data/clover/overlay";
import { menuRepository } from "@/lib/menu-repository";
import master from "../../../../data/menu.json";

const masterItems = master.categories.flatMap((category) => category.items);
const byName = new Map(cloverSnapshot.items.map((item) => [item.name, item]));

describe("approved Inntime additions in the shared Clover register", () => {
  it("matches each approved register price to the master in cents", () => {
    const names = [
      "Gâteau entier — au choix",
      "Cheesecake entier — au choix",
      "Brochette de Porc",
      "Brochette de Poulet",
      "Sauce extra",
      "Extra garniture — salades",
      "Extra sauce — burgers",
      "Extra pizza — Fromage",
      "Extra pizza — Garniture",
      "Extra pizza — Viande",
      "Substitution — petite poutine",
    ];
    for (const name of names) {
      const record = masterItems.find((item) => item.name === name);
      expect(record, name).toBeDefined();
      expect(byName.get(name), name).toMatchObject({
        available: true,
        price: Math.round(record!.pickup * 100),
      });
    }
  });

  it("preserves each existing sub and its 14-inch register price without a duplicate listing", () => {
    const subs = menuRepository.getItemsInCategory("cat-subs", null);
    const sized = cloverSnapshot.items.filter(
      (item) => item.name.startsWith("Sous-marin ") && item.name.endsWith(' — 14"'),
    );
    expect(sized).toHaveLength(8);
    for (const large of sized) {
      const base = byName.get(large.name.replace(' — 14"', ""));
      expect(base, large.name).toBeDefined();
      const sizeGroup = cloverSnapshot.modifierGroups.find(
        (group) =>
          base!.modifierGroupIds.includes(group.id) && group.name.startsWith("Grandeur sous-marin"),
      );
      const option = sizeGroup?.modifiers.find(
        (choice) => choice.name === "14 POUCE" && choice.available,
      );
      expect(option, large.name).toBeDefined();
      expect(base!.price + option!.price, large.name).toBe(large.price);
      expect(subs.filter((item) => item.cloverItemId === base!.id)).toHaveLength(1);
      expect(subs.some((item) => item.cloverItemId === large.id)).toBe(false);
    }
  });

  it("offers the two single skewers in the normal menu at the pickup rate", () => {
    for (const id of ["brochette-de-porc", "brochette-de-poulet"]) {
      const item = menuRepository
        .getItemsInCategory("cat-pita-plates", null)
        .find((i) => i.id === id);
      expect(item).toMatchObject({
        cloverItemId: cloverItemForSite(id)?.id,
        affiche: 5,
        price: 5.75,
        isAvailable: true,
      });
    }
  });
});
