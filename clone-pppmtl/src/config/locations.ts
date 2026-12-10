/**
 * Multi-location registry for the Pizza Inntime platform.
 *
 * Rules enforced here:
 * - `lifecycleStatus` (store lifecycle) is NOT the same as "open right now".
 *   Live open/closed is only derived when `hours.weekly` is configured.
 * - Every external destination is per-location. Global brand accounts live in
 *   `brandSocial`; a location falls back to them only when it has none.
 * - `null` means "not confirmed yet" and must render as a truthful fallback.
 *   Never invent a phone, hour, price or storefront link.
 */

import { pppBusiness } from "@/config/business";
import { externalPresence } from "@/config/external-presence";

export type LocationLifecycle = "open" | "coming_soon" | "closed" | "temporarily_closed";

export interface LocationOrdering {
  /** Inntime Direct in-app ordering is available for this store. */
  direct: boolean;
  uberEats: string | null;
  doorDash: string | null;
  skip: string | null;
  tooGoodToGo: string | null;
  clover: string | null;
}

export interface LocationSocial {
  facebook: string | null;
  instagram: string | null;
  tiktok: string | null;
  x: string | null;
}

export interface LocationGoogle {
  listingUrl: string | null;
  reviewsUrl: string | null;
  directionsUrl: string | null;
  embedUrl: string | null;
  rating: number | null;
  reviewCount: number | null;
  lastSyncedAt: string | null;
}

export interface LocationSupport {
  /** Who the customer must contact for an order placed on each channel. */
  directPhone: string | null;
  directPhoneDisplay: string | null;
  email: string | null;
  marketplaceNote: boolean;
}

export interface RestaurantLocation {
  id: string;
  slug: string;
  displayName: string;
  neighborhood: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  phone: { display: string; e164: string } | null;
  lifecycleStatus: LocationLifecycle;
  /** Short truthful note when hours are not configured. */
  statusNote: string | null;
  openingHours: Record<string, { opens: string; closes: string }[]> | null;
  specialHours: Array<{ date: string; label: string }> | null;
  google: LocationGoogle;
  social: LocationSocial;
  ordering: LocationOrdering;
  discovery: { birdeye: string | null; restoEnLigne: string | null };
  legacy: Record<string, string>;
  support: LocationSupport;
  /** "verified" = this store's menu/prices have been confirmed for display. */
  menuScope: "verified" | "not-published";
  seo: { titleEn: string; titleFr: string; descriptionEn: string; descriptionFr: string };
  storyEn: string | null;
  storyFr: string | null;
}

/** Accounts that belong to the brand, not to one storefront. */
export const brandSocial = {
  facebook: externalPresence.social.facebook,
  instagram: externalPresence.social.instagram,
  tiktok: externalPresence.social.tiktok,
  x: externalPresence.social.x,
};

function mapsFor(query: string) {
  const q = encodeURIComponent(query);
  return {
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
    embedUrl: `https://www.google.com/maps?q=${q}&output=embed`,
  };
}

const emptyOrdering: LocationOrdering = {
  direct: false,
  uberEats: null,
  doorDash: null,
  skip: null,
  tooGoodToGo: null,
  clover: null,
};

const emptySocial: LocationSocial = { facebook: null, instagram: null, tiktok: null, x: null };

export const NDG_LOCATION_ID = "loc-ndg-somerled";

const HOURS_ALL_DAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;
const dailyHours = (opens: string, closes: string) =>
  Object.fromEntries(HOURS_ALL_DAYS.map((d) => [d, [{ opens, closes }]])) as Record<
    string,
    { opens: string; closes: string }[]
  >;

function inntimeLocation(input: {
  id: string;
  slug: string;
  area: string;
  address: string;
  postalCode: string;
  hours: { opens: string; closes: string } | null;
  doorDash: string | null;
  direct: boolean;
  storyEn: string;
  storyFr: string;
}): RestaurantLocation {
  const full = `Pizza Inntime, ${input.address}, Montréal, QC ${input.postalCode}`;
  return {
    id: input.id,
    slug: input.slug,
    displayName: `Pizza Inntime — ${input.area}`,
    neighborhood: input.area,
    address: input.address,
    city: "Montréal",
    province: "QC",
    postalCode: input.postalCode,
    phone: { display: pppBusiness.phone.display, e164: pppBusiness.phone.e164 },
    lifecycleStatus: "open",
    statusNote: null,
    openingHours: input.hours ? dailyHours(input.hours.opens, input.hours.closes) : null,
    specialHours: null,
    google: {
      listingUrl: null,
      reviewsUrl: null,
      ...mapsFor(full),
      rating: null,
      reviewCount: null,
      lastSyncedAt: null,
    },
    social: emptySocial,
    ordering: {
      ...emptyOrdering,
      direct: input.direct,
      doorDash: input.doorDash,
      clover: externalPresence.ordering.clover,
    },
    discovery: { birdeye: null, restoEnLigne: null },
    legacy: {},
    support: {
      directPhone: pppBusiness.phone.e164,
      directPhoneDisplay: pppBusiness.phone.display,
      email: null,
      marketplaceNote: true,
    },
    menuScope: "verified",
    seo: {
      titleEn: `Pizza Inntime ${input.area} — ${input.address}, Montréal`,
      titleFr: `Pizza Inntime ${input.area} — ${input.address}, Montréal`,
      descriptionEn: `Order pizza, combos and poutine from Pizza Inntime in ${input.area}, ${input.address}, Montréal.`,
      descriptionFr: `Commandez pizza, combos et poutine chez Pizza Inntime à ${input.area}, ${input.address}, Montréal.`,
    },
    storyEn: input.storyEn,
    storyFr: input.storyFr,
  };
}

/** Pizza Inntime kitchens. Hours: 11:00–23:00 every day (owner rule; the 16:00–03:00 exception is Pizza Inntime NDG only). */
export const restaurantLocations: RestaurantLocation[] = [
  inntimeLocation({
    id: NDG_LOCATION_ID,
    slug: "ndg",
    area: "Notre-Dame-de-Grâce",
    address: "6280 av. Somerled",
    postalCode: "H3X 2B6",
    hours: { opens: "11:00", closes: "23:00" },
    doorDash: externalPresence.ordering.doorDash,
    direct: true,
    storyEn: "Our Notre-Dame-de-Grâce kitchen.",
    storyFr: "Notre cuisine de Notre-Dame-de-Grâce.",
  }),
  inntimeLocation({
    id: "loc-saint-leonard",
    slug: "saint-leonard",
    area: "Saint-Léonard",
    address: "5839 rue Jean-Talon E",
    postalCode: "H1S 1M4",
    hours: { opens: "11:00", closes: "23:00" },
    doorDash: null,
    direct: false,
    storyEn: "Our Saint-Léonard kitchen.",
    storyFr: "Notre cuisine de Saint-Léonard.",
  }),
  inntimeLocation({
    id: "loc-hochelaga",
    slug: "hochelaga",
    area: "Hochelaga",
    address: "3583 rue Sainte-Catherine E",
    postalCode: "H1W 3E4",
    hours: null,
    doorDash: null,
    direct: false,
    storyEn: "Our Hochelaga kitchen.",
    storyFr: "Notre cuisine d'Hochelaga.",
  }),
];

export const openLocations = restaurantLocations.filter((l) => l.lifecycleStatus === "open");
export const comingSoonLocations = restaurantLocations.filter(
  (l) => l.lifecycleStatus === "coming_soon",
);
export const pastLocations = restaurantLocations.filter(
  (l) => l.lifecycleStatus === "closed" || l.lifecycleStatus === "temporarily_closed",
);

export function locationBySlug(slug: string) {
  return restaurantLocations.find((l) => l.slug === slug);
}

export function locationById(id: string) {
  return restaurantLocations.find((l) => l.id === id);
}

/** Only OPEN stores with Inntime Direct enabled can start an in-app order. */
export function canOrder(loc: RestaurantLocation) {
  return loc.lifecycleStatus === "open" && loc.ordering.direct;
}

export function locationSocial(loc: RestaurantLocation) {
  return {
    facebook: loc.social.facebook ?? brandSocial.facebook,
    instagram: loc.social.instagram ?? brandSocial.instagram,
    tiktok: loc.social.tiktok ?? brandSocial.tiktok,
    x: loc.social.x ?? brandSocial.x,
  };
}

export const defaultLocation = restaurantLocations[0]!;
