/**
 * Pizza Inntime online price rules (master catalogue v3 + Matt's directive).
 *
 * The Clover register holds the poster price ("affiche"). Online:
 *   - pickup   = affiche × 1.15
 *   - delivery = affiche × 1.20
 *   - Bol Choix du Chef, when sold online = affiche × 1.40 (labour surcharge; the three bowls are currently
 *     kept off the online menu by Matt's decision, so this only applies if they are ever published).
 * Options (DUO +2.50 drink only, TRIO +5.00, COMBO +7.00 main dishes only) are flat dollar amounts held by the
 * Clover option groups themselves and are NOT multiplied.
 */
export type PriceMode = "pickup" | "delivery";

export const PICKUP_FACTOR = 1.15;
export const DELIVERY_FACTOR = 1.2;
export const BOL_FACTOR = 1.4;

export const OPTION_ADDERS = { duo: 2.5, trio: 5, combo: 7 } as const;

export function isBolChoixDuChef(name: string): boolean {
  return /^bol choix du chef/i.test(name.trim());
}

/** Online price of one item in dollars, from its poster price. */
export function modePrice(affiche: number, mode: PriceMode, opts?: { name?: string }): number {
  const factor =
    opts?.name && isBolChoixDuChef(opts.name)
      ? BOL_FACTOR
      : mode === "delivery"
        ? DELIVERY_FACTOR
        : PICKUP_FACTOR;
  return Math.round(affiche * 100 * factor) / 100;
}

/** Same rule in cents, for the server. */
export function modePriceCents(
  afficheCents: number,
  mode: PriceMode,
  opts?: { name?: string },
): number {
  const factor =
    opts?.name && isBolChoixDuChef(opts.name)
      ? BOL_FACTOR
      : mode === "delivery"
        ? DELIVERY_FACTOR
        : PICKUP_FACTOR;
  return Math.round(afficheCents * factor);
}

export function modeFromOrderType(orderType: string): PriceMode {
  return orderType === "DELIVERY" ? "delivery" : "pickup";
}
