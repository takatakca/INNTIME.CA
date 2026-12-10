/**
 * Single customer-facing registry of every external Pizza Inntime destination.
 *
 * Canonical business truth (address / phone / brand) lives in
 * `src/config/business.ts`. Nothing here may override it: marketplaces and
 * directories are links, never authority.
 */

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  /** The restaurant's storefront on that marketplace — where an order is placed. */
  orderingUrl: string;
  /** That marketplace's own help/support destination — never the storefront. */
  supportUrl: string;
  /** Where a placed order can be tracked on that marketplace, if different from supportUrl. */
  trackingUrl: string;
  /** Local brand asset. null renders the branded-text fallback card. */
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

/** Strips marketing/tracking params while keeping the store path intact. */
function clean(url: string) {
  try {
    const u = new URL(url);
    for (const key of [...u.searchParams.keys()]) {
      if (/^(srsltid|utm_|_t$|_r$|mibextid|pl$|fbclid|gclid|s$|t$)/i.test(key)) {
        u.searchParams.delete(key);
      }
    }
    return u.toString().replace(/\?$/, "");
  } catch {
    return url;
  }
}

export const orderingChannels: OrderingChannelConfig[] = [
  {
    id: "uber_eats",
    name: "Uber Eats",
    // Pizza Inntime's Uber Eats store is hidden today (brands.ts: live=false): no storefront link is published.
    orderingUrl: "",
    supportUrl: "https://help.uber.com/ubereats",
    trackingUrl: "https://www.ubereats.com/orders",
    logo: "/brands/uber-eats.svg",
    labelEn: "Order on Uber Eats",
    labelFr: "Commander sur Uber Eats",
  },
  {
    id: "doordash",
    name: "DoorDash",
    // Store 28519423 (6280 av. Somerled), public menu verified 2026-12-05.
    orderingUrl:
      "https://www.doordash.com/en-US/store/pizza-intime-24-7-montr%C3%A9al-nord-28519423/",
    supportUrl: "https://help.doordash.com/en-ca/consumers",
    trackingUrl: "https://www.doordash.com/orders/",
    logo: "/brands/doordash.svg",
    labelEn: "Order on DoorDash",
    labelFr: "Commander sur DoorDash",
  },
  {
    id: "skip",
    name: "SkipTheDishes",
    // No SkipTheDishes storefront is recorded for Pizza Inntime.
    orderingUrl: "",
    supportUrl: "https://www.skipthedishes.com/contact-us",
    trackingUrl: "https://www.skipthedishes.com/account/orders",
    logo: "/brands/skip.svg",
    labelEn: "Order on Skip",
    labelFr: "Commander sur Skip",
  },
];

/** Channels that have a real storefront for this brand (never render a button without a link). */
export const liveOrderingChannels = orderingChannels.filter((c) => c.orderingUrl);

export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: null as string | null,
    doorDash: orderingChannels[1]!.orderingUrl,
    skip: null as string | null,
    clover: "https://www.clover.com/online-ordering/6280" as string | null,
  },
  // Pizza Inntime social accounts are not confirmed in the repository: null = shown as "not available yet", never invented.
  social: {
    facebook: null as string | null,
    facebookNdg: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    x: null as string | null,
  },
  discovery: {
    google: null as string | null,
    birdeye: null as string | null,
    restoEnLigne: null as string | null,
  },
  legacy: {} as Record<string, string>,
} as const;

/** Brand social profiles safe to publish in structured data (none confirmed yet). */
export const currentBrandSameAs: string[] = [];
