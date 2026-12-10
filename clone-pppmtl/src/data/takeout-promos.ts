import type { OrderMode } from "@/data/menu";

/**
 * Three promotional menus sold at the counter / by phone only (decision of Matt, 2026-12-10).
 * They are DISPLAY-ONLY: they are not menu items, have no Clover slot, cannot be put in a cart and are never
 * shown in delivery mode. Prices are the master catalogue v3 pickup (poster) prices, shown as-is, + taxes.
 */
export interface TakeoutPromo {
  id: string;
  nameFr: string;
  nameEn: string;
  nameEs: string;
  descriptionFr: string;
  descriptionEn: string;
  descriptionEs: string;
  /** CAD, v3 pickup (poster) price. */
  price: number;
}

export const takeoutPromos: readonly TakeoutPromo[] = [
  {
    id: "promo-pizza-large-14",
    nameFr: 'Promo — Une pizza large 14"',
    nameEn: 'Promo — One large 14" pizza',
    descriptionFr: "Pizza large 14 pouces au choix : fromage, pepperoni ou champignon.",
    descriptionEn: "Large 14-inch pizza of your choice: cheese, pepperoni or mushroom.",
    nameEs: "Promoción — Una pizza grande de 14 pulgadas",
    descriptionEs: "Una pizza grande de 14 pulgadas a elegir: queso, pepperoni o champiñones.",
    price: 16.99,
  },
  {
    id: "promo-repas-familial",
    nameFr: "Promo — Repas familial",
    nameEn: "Promo — Family meal",
    descriptionFr:
      "Pizza large 14 pouces (fromage, pepperoni, toute garnie ou végétarienne), 6 morceaux de poulet frit, 1 frite, 1 salade de chou et 1 sauce au choix.",
    descriptionEn:
      "Large 14-inch pizza (cheese, pepperoni, all-dressed or vegetarian), 6 pieces of fried chicken, a side of fries, coleslaw and 1 sauce of your choice.",
    nameEs: "Promoción — Comida familiar",
    descriptionEs:
      "Una pizza grande de 14 pulgadas (queso, pepperoni, con todo o vegetariana), 6 piezas de pollo frito, una porción de papas fritas, una ensalada de col y una salsa a elegir.",
    price: 40.99,
  },
  {
    id: "promo-super-familial",
    nameFr: "Promo — Super familial",
    nameEn: "Promo — Super family meal",
    descriptionFr:
      "2 pizzas larges 14 pouces (fromage, pepperoni, toute garnie ou végétarienne), 6 morceaux de poulet frit, 1 frite, 1 salade de chou, 1 sauce au choix et 4 breuvages.",
    descriptionEn:
      "2 large 14-inch pizzas (cheese, pepperoni, all-dressed or vegetarian), 6 pieces of fried chicken, a side of fries, coleslaw, 1 sauce of your choice and 4 beverages.",
    nameEs: "Promoción — Súper familiar",
    descriptionEs:
      "Dos pizzas grandes de 14 pulgadas (queso, pepperoni, con todo o vegetarianas), 6 piezas de pollo frito, una porción de papas fritas, una ensalada de col, una salsa a elegir y 4 bebidas.",
    price: 59.99,
  },
];

/** The promos to show for an order mode: pickup only, never delivery. */
export function takeoutPromosFor(mode: OrderMode): readonly TakeoutPromo[] {
  return mode === "pickup" ? takeoutPromos : [];
}
