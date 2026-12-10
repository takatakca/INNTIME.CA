import { describe, expect, it } from "vitest";
import {
  BRANDS,
  DEFAULT_BRAND_ID,
  KITCHENS,
  brandPhone,
  formatTime,
  getBrand,
  isPreviewHost,
  resolveBrandId,
} from "@/config/brands";
import { restaurantLocations } from "@/config/locations";

/** Pizza Inntime is the only brand of this site (clone of the PPP codebase, single-brand). */
describe("brand registry", () => {
  it("has exactly one brand, Pizza Inntime, on inntime.ca", () => {
    expect(BRANDS.map((b) => b.id)).toEqual(["inntime"]);
    expect(DEFAULT_BRAND_ID).toBe("inntime");
    expect(getBrand("inntime").domain).toBe("inntime.ca");
  });

  it("resolves every host (brand domain, www, preview, unknown) to Pizza Inntime", () => {
    for (const host of [
      "inntime.ca",
      "www.inntime.ca",
      "preview.inntime.ca",
      "localhost:3000",
      "x.sslip.io",
      "",
      null,
    ]) {
      expect(resolveBrandId(host)).toBe("inntime");
    }
    expect(isPreviewHost("preview.inntime.ca")).toBe(true);
    expect(isPreviewHost("inntime.ca")).toBe(false);
  });

  it("uses the brand's phone number 450-999-4999 everywhere", () => {
    expect(brandPhone(getBrand("inntime")).display).toBe("450-999-4999");
    expect(brandPhone(getBrand("inntime")).e164).toBe("+14509994999");
  });

  it("never carries an O'Crêpe address or the PPP late-night hours", () => {
    const text = JSON.stringify({ BRANDS, KITCHENS, restaurantLocations });
    expect(text).not.toContain("6284");
    expect(text).not.toMatch(/O.Cr[eê]pe/i);
    expect(text).not.toContain('"closes":"03:00"');
  });
});

describe("kitchens and locations (canonical data of this brand)", () => {
  it("NDG is 6280 av. Somerled and Saint-Léonard is 5839 rue Jean-Talon E, both 11:00–23:00", () => {
    expect(KITCHENS.ndg.street).toMatch(/6280/);
    expect(KITCHENS.ndg.street).toMatch(/Somerled/);
    expect(KITCHENS.ndg.hours).toEqual({ opens: "11:00", closes: "23:00" });
    expect(KITCHENS["st-leonard"].street).toMatch(/5839/);
    expect(KITCHENS["st-leonard"].street).toMatch(/Jean-Talon/);
    expect(KITCHENS["st-leonard"].hours).toEqual({ opens: "11:00", closes: "23:00" });
  });

  it("Hochelaga hours stay unpublished until approved", () => {
    expect(KITCHENS.hochelaga.hours).toBeNull();
  });

  it("the site locations match the kitchens' addresses", () => {
    const ndg = restaurantLocations.find((l) => l.slug === "ndg");
    const sl = restaurantLocations.find((l) => l.slug === "saint-leonard");
    expect(ndg?.address).toMatch(/6280/);
    expect(sl?.address).toMatch(/5839/);
  });

  it("formats times in French and English", () => {
    expect(formatTime("23:00", "fr")).toBe("23 h");
    expect(formatTime("23:00", "en")).toBe("11:00 PM");
  });
});
